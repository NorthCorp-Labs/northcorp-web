<script setup lang="ts">
import { nextTick, reactive, ref } from 'vue'
import type { SuggestedQuestion } from '../../types/data'
import { streamQuery, type RefItem } from '../../composables/useApi'
import { requireKey } from '../../composables/useAccessKey'

const props = defineProps<{
  documentId: string
  sessionId: string
  suggested: SuggestedQuestion[]
}>()

const emit = defineEmits<{
  /** Fires when a new query starts — parent should clear PDF highlights. */
  (e: 'queryStart'): void
  /** Fires when references arrive — parent should highlight + scroll the PDF. */
  (e: 'refs', refs: RefItem[]): void
}>()

interface Message {
  who: 'analyst' | 'lexforge'
  /** When streaming, this grows over time. */
  text: string
  /** Current progress label from the agent ("checking metadata…" etc.). Cleared once tokens arrive. */
  status?: string
  /** True until any byte (status or token) arrives — drives the initial "thinking…" blinker. */
  thinking?: boolean
  /** True while bytes are still flowing in. */
  streaming?: boolean
  /** Resolved heading breadcrumb references — rendered as chips under the bubble. */
  refs?: RefItem[]
}

const messages = ref<Message[]>([
  reactive({
    who: 'lexforge',
    text:
      'Document ingested. Ask anything about the filing, or pick a starting point below.',
  } as Message),
])

const draft = ref('')
const inFlight = ref(false)
const feedEl = ref<HTMLDivElement | null>(null)
const suggestOpen = ref(false)

function onComposerFocus(e: FocusEvent) {
  if (!requireKey()) {
    ;(e.target as HTMLInputElement).blur()
  }
}

async function scrollToBottom() {
  await nextTick()
  const el = feedEl.value
  if (el) el.scrollTop = el.scrollHeight
}

async function ask(q: string) {
  if (!q.trim() || inFlight.value) return
  if (!requireKey()) return
  inFlight.value = true

  // Tell the PDF pane to drop any highlights from a previous answer.
  emit('queryStart')

  messages.value.push(reactive({ who: 'analyst', text: q } as Message))
  // reactive() so direct mutations (reply.text += ...) trigger re-renders.
  // Without it, Vue only sees the proxy via messages.value[i] and our
  // local-var mutations would silently bypass reactivity.
  const reply = reactive<Message>({
    who: 'lexforge',
    text: '',
    thinking: true,
    streaming: true,
  })
  messages.value.push(reply)
  await scrollToBottom()

  try {
    for await (const ev of streamQuery(props.documentId, q, props.sessionId)) {
      if (reply.thinking) reply.thinking = false
      if (ev.type === 'status') {
        reply.status = ev.text
      } else if (ev.type === 'token') {
        // First token: drop status pill, start filling text.
        if (reply.status) reply.status = undefined
        reply.text += ev.text
      } else if (ev.type === 'refs') {
        reply.refs = ev.items
        emit('refs', ev.items)
      }
      await scrollToBottom()
    }
  } catch (e) {
    reply.thinking = false
    reply.status = undefined
    console.warn('chat query failed', e)
    const msg = (e as Error)?.message
    reply.text =
      msg === 'expired'
        ? 'Your access key has expired. Please request a new one.'
        : msg === 'unauthorized'
        ? 'Your access key is invalid. Please request a new one.'
        : "Sorry, I couldn't reach the service right now. Please try again in a moment."
  } finally {
    reply.streaming = false
    reply.status = undefined
    inFlight.value = false
    await scrollToBottom()
  }
}

function onSubmit() {
  const v = draft.value.trim()
  if (!v) return
  draft.value = ''
  ask(v)
}
</script>

<template>
  <div class="pane">
    <div class="pane-head">
      <div class="ttl">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        Conversation
      </div>
      <div class="meta">Session · 0142</div>
    </div>
    <div class="chat-body">
      <div ref="feedEl" class="chat-feed">
        <div v-for="(m, i) in messages" :key="i" :class="['msg', m.who === 'analyst' ? 'user' : 'bot']">
          <div class="who">{{ m.who === 'analyst' ? 'Analyst' : 'LexForge' }}</div>
          <div class="bubble">
            <span v-if="m.thinking" class="thinking">thinking</span>
            <span v-else-if="m.status && !m.text" class="status">{{ m.status }}</span>
            <span v-else class="answer">{{ m.text }}</span>
            <span v-if="m.streaming && !m.thinking && !m.status" class="caret">▍</span>
            <div v-if="m.refs && m.refs.length" class="refs">
              <div class="refs-label">References</div>
              <div class="refs-row">
                <div v-for="(r, j) in m.refs" :key="j" class="ref-bubble" :title="r.label">{{ r.label }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="suggest-wrap" :class="{ open: suggestOpen }">
        <button
          class="suggest-label"
          type="button"
          :aria-expanded="suggestOpen"
          @click="suggestOpen = !suggestOpen"
        >
          <span>Suggested questions</span>
          <span class="chev" aria-hidden="true">{{ suggestOpen ? '−' : '+' }}</span>
        </button>
        <div class="suggest">
          <button v-for="(s, i) in suggested" :key="i" @click="ask(s.q)" :disabled="inFlight">
            {{ s.label }} <span class="ar">→</span>
          </button>
        </div>
      </div>

      <form class="composer" @submit.prevent="onSubmit">
        <input
          v-model="draft"
          type="text"
          placeholder="Ask LexForge…"
          :disabled="inFlight"
          @focus="onComposerFocus"
        />
        <button type="submit" class="send" aria-label="Send" :disabled="inFlight">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.pane {
  background: linear-gradient(180deg, var(--panel-2), var(--panel));
  border: 1px solid var(--panel-line); border-radius: 4px;
  display: flex; flex-direction: column; overflow: hidden; position: relative;
  backdrop-filter: blur(10px); height: 100%;
}
.pane-head {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 14px 18px; border-bottom: 1px solid var(--panel-line);
  font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.18em;
  text-transform: uppercase; color: var(--ink-3);
}
.ttl { display: flex; align-items: center; gap: 10px; color: var(--ink-2); }
.ttl svg { width: 14px; height: 14px; color: var(--accent); }
.meta { color: var(--ink-3); }

.chat-body { display: flex; flex-direction: column; flex: 1; min-height: 0; }
.chat-feed { flex: 1; padding: 20px; overflow: auto; display: flex; flex-direction: column; gap: 14px; }
.chat-feed::-webkit-scrollbar { width: 8px; }
.chat-feed::-webkit-scrollbar-track { background: transparent; }
.chat-feed::-webkit-scrollbar-thumb { background: var(--line-2); border-radius: 99px; }

.msg { max-width: 88%; font-size: 13px; line-height: 1.55; }
.msg.user { align-self: flex-end; }
.msg.user .bubble {
  background: var(--accent); color: var(--on-accent);
  padding: 10px 14px; border-radius: 14px 14px 4px 14px;
  font-family: 'Geist', sans-serif; font-weight: 500; font-size: 13px;
}
.msg.bot .bubble {
  background: var(--bg-2); color: var(--ink); border: 1px solid var(--panel-line);
  padding: 12px 14px; border-radius: 14px 14px 14px 4px;
  white-space: pre-wrap; word-wrap: break-word;
}
.who {
  font-family: 'JetBrains Mono', monospace; font-size: 9px; letter-spacing: 0.15em;
  text-transform: uppercase; color: var(--ink-3); margin-bottom: 6px;
}
.msg.user .who { text-align: right; }
.msg.bot .who::before { content: '◇ '; color: var(--accent); }

/* "thinking…" blinker (pre-status) */
.thinking {
  display: inline-block;
  font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.18em;
  text-transform: uppercase; color: var(--accent);
  animation: think 1.1s ease-in-out infinite;
}
.thinking::after { content: '…'; }
@keyframes think { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }

/* reference bubbles — nested inside the parent reply bubble */
.refs {
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px dashed var(--panel-line);
  display: flex; flex-direction: column; gap: 8px;
}
.refs-label {
  font-family: 'JetBrains Mono', monospace; font-size: 9.5px; letter-spacing: 0.18em;
  text-transform: uppercase; color: var(--ink-3);
}
.refs-row {
  display: flex; flex-direction: column; gap: 6px; align-items: flex-start;
}
.ref-bubble {
  display: inline-block;
  background: rgba(37, 211, 230, 0.08);
  color: var(--accent);
  border: 1px solid var(--accent);
  padding: 3px 9px;
  border-radius: 99px;
  font-family: 'JetBrains Mono', monospace; font-size: 10px; line-height: 1.3;
  letter-spacing: 0.02em;
  max-width: 100%;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  cursor: default;
}
[data-theme='light'] .ref-bubble { background: rgba(13, 111, 126, 0.08); }

/* live progress label (status events from the agent graph) */
.status {
  display: inline-flex; align-items: center; gap: 8px;
  font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.14em;
  text-transform: uppercase; color: var(--accent);
}
.status::before {
  content: ''; width: 6px; height: 6px; border-radius: 99px;
  background: var(--accent); box-shadow: 0 0 0 3px rgba(37, 211, 230, 0.18);
  animation: pulse 1.1s ease-in-out infinite;
}
@keyframes pulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }

/* token-stream caret */
.caret {
  display: inline-block; margin-left: 2px; color: var(--accent);
  animation: caret 0.9s steps(1) infinite;
}
@keyframes caret { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0; } }

.suggest-wrap {
  padding: 14px 18px 12px; border-top: 1px solid var(--panel-line); background: var(--panel-2);
}
.suggest-label {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  width: 100%; background: transparent; border: none; padding: 0;
  font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.18em;
  text-transform: uppercase; color: var(--ink-3); margin-bottom: 10px;
  cursor: default; text-align: left;
}
.suggest-label .chev { display: none; font-size: 14px; color: var(--ink-2); line-height: 1; }
.suggest { display: flex; flex-direction: column; gap: 6px; }
.suggest button {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  text-align: left; background: transparent; color: var(--ink-2);
  border: 1px solid var(--line-2); border-radius: 99px;
  padding: 9px 14px; font-family: 'Inter Tight', sans-serif; font-size: 12.5px; cursor: pointer;
  transition: all 0.18s;
}
.suggest button:hover:not(:disabled) {
  color: var(--ink); border-color: var(--accent); background: var(--hover-tint);
}
.suggest button:disabled { opacity: 0.5; cursor: not-allowed; }
.suggest button .ar {
  color: var(--ink-3); font-family: 'JetBrains Mono', monospace; font-size: 11px;
  transition: transform 0.2s, color 0.2s;
}
.suggest button:hover:not(:disabled) .ar { color: var(--accent); transform: translateX(2px); }

.composer { display: flex; gap: 10px; padding: 12px 14px; border-top: 1px solid var(--panel-line); align-items: center; }
.composer input {
  flex: 1; background: transparent; border: 1px solid var(--line-2); color: var(--ink);
  padding: 10px 14px; border-radius: 99px; font-family: inherit; font-size: 13px; outline: none;
}
.composer input::placeholder { color: var(--ink-3); }
.composer input:focus { border-color: var(--accent); }
.composer .send {
  width: 36px; height: 36px; border-radius: 99px; background: var(--accent); color: var(--on-accent);
  border: none; cursor: pointer; display: grid; place-items: center;
}
.composer .send:disabled { opacity: 0.5; cursor: not-allowed; }

/* Collapse the suggested questions list on mobile to save vertical room. */
@media (max-width: 720px) {
  .suggest-label { cursor: pointer; margin-bottom: 0; padding: 4px 0; }
  .suggest-label .chev { display: inline; }
  .suggest-wrap .suggest {
    max-height: 0; overflow: hidden;
    transition: max-height 0.25s ease, margin-top 0.25s ease;
  }
  .suggest-wrap.open .suggest { max-height: 360px; overflow: auto; margin-top: 10px; }
}
</style>
