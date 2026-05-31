<script setup lang="ts">
import { ref, watch } from 'vue'
import { closeKeyModal, isKeyModalOpen, modalReason, setAccessKey } from '../composables/useAccessKey'
import { generateAccessKey, verifyToken } from '../composables/useApi'

type Phase = 'request' | 'enter'
const phase = ref<Phase>('request')

const email = ref('')
const company = ref('')
const keyInput = ref('')

const submitting = ref(false)
const verifying = ref(false)
const error = ref<string | null>(null)

// If the modal was opened due to an expired/invalid existing key, jump straight
// to the "enter" phase so the user can paste a replacement immediately.
watch(isKeyModalOpen, (open) => {
  if (open && modalReason.value) {
    phase.value = 'enter'
  }
})

function reset() {
  phase.value = 'request'
  email.value = ''
  company.value = ''
  keyInput.value = ''
  error.value = null
  submitting.value = false
  verifying.value = false
}

function onClose() {
  closeKeyModal()
  reset()
}

async function onGenerate() {
  error.value = null
  if (!email.value.trim() || !company.value.trim()) {
    error.value = 'Please fill in both fields.'
    return
  }
  submitting.value = true
  try {
    await generateAccessKey({ email: email.value.trim(), company: company.value.trim() })
    phase.value = 'enter'
  } catch (e) {
    console.warn('generate_key failed', e)
    error.value = "Sorry, couldn't generate a key right now. Please try again."
  } finally {
    submitting.value = false
  }
}

async function onSaveKey() {
  const k = keyInput.value.trim()
  error.value = null
  if (!k) {
    error.value = 'Paste the key you received in your email.'
    return
  }
  verifying.value = true
  try {
    const result = await verifyToken(k)
    if (result === 'ok') {
      setAccessKey(k)
      onClose()
      return
    }
    if (result === 'expired') {
      error.value = 'This key has expired. Please request a new one.'
    } else if (result === 'invalid') {
      error.value = 'This key is invalid. Please check and try again.'
    } else {
      error.value = "Couldn't verify the key right now. Please try again in a moment."
    }
  } catch (e) {
    console.warn('verify-token failed', e)
    error.value = "Couldn't reach the verification service. Please try again."
  } finally {
    verifying.value = false
  }
}
</script>

<template>
  <Teleport to="body">
    <div v-if="isKeyModalOpen" class="ak-backdrop" @click.self="onClose">
      <div class="ak-card" role="dialog" aria-modal="true">
        <button class="ak-close" aria-label="Close" @click="onClose">×</button>

        <div class="ak-eyebrow">
          <span class="dot"></span>
          <span>Access · LexForge</span>
        </div>

        <template v-if="phase === 'request'">
          <h3 class="ak-title">Unlock the engine.</h3>
          <p class="ak-lede">
            Generate a free access key, or paste an existing one to continue.
          </p>

          <div class="ak-field">
            <label>Email</label>
            <input v-model="email" type="email" placeholder="you@company.com" :disabled="submitting" />
          </div>
          <div class="ak-field">
            <label>Company</label>
            <input v-model="company" type="text" placeholder="Acme Inc." :disabled="submitting" />
          </div>

          <p v-if="error" class="ak-error">{{ error }}</p>

          <button class="ak-cta" :disabled="submitting" @click="onGenerate">
            <span v-if="submitting">Generating…</span>
            <span v-else>Generate key <span class="arr">→</span></span>
          </button>

          <div class="ak-divider"><span>or</span></div>

          <button class="ak-link" type="button" @click="phase = 'enter'">
            I already have a key
          </button>

          <p class="ak-note">
            Access keys help us keep LexForge fast and abuse-free. Your details
            stay private — we use them only to issue and revoke keys. Thanks for
            bearing with us.
          </p>
        </template>

        <template v-else>
          <div v-if="modalReason === 'expired'" class="ak-banner expired">
            <div class="ak-banner-title">Your token has expired</div>
            <div class="ak-banner-body">Request a new one below, or paste a fresh key to continue.</div>
          </div>
          <div v-else-if="modalReason === 'invalid'" class="ak-banner invalid">
            <div class="ak-banner-title">Your token is invalid</div>
            <div class="ak-banner-body">Paste a valid key, or request a new one.</div>
          </div>

          <h3 class="ak-title">{{ modalReason ? 'Update your key.' : 'Key sent.' }}</h3>
          <p v-if="!modalReason" class="ak-lede">
            We've sent a key to <b>{{ email || 'your inbox' }}</b>. Paste it below to continue.
          </p>

          <div class="ak-field">
            <label>Access key</label>
            <input
              v-model="keyInput"
              type="text"
              placeholder="nck_…"
              autocomplete="off"
              spellcheck="false"
              :disabled="verifying"
              @keydown.enter.prevent="onSaveKey"
            />
          </div>

          <p v-if="error" class="ak-error">{{ error }}</p>

          <button class="ak-cta" :disabled="verifying" @click="onSaveKey">
            <span v-if="verifying">Verifying…</span>
            <span v-else>Save & continue <span class="arr">→</span></span>
          </button>

          <button class="ak-link" type="button" :disabled="verifying" @click="phase = 'request'; error = null">
            ← Request a new key
          </button>
        </template>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.ak-backdrop {
  position: fixed; inset: 0; z-index: 9998;
  background: rgba(2, 6, 18, 0.65);
  backdrop-filter: blur(8px);
  display: grid; place-items: center;
  padding: 24px;
  animation: ak-fade 0.18s ease;
}
@keyframes ak-fade { from { opacity: 0; } to { opacity: 1; } }

.ak-card {
  position: relative;
  width: 100%; max-width: 440px;
  background: linear-gradient(180deg, var(--panel-2), var(--panel));
  border: 1px solid var(--line-2); border-radius: 4px;
  padding: 32px 28px 28px;
  color: var(--ink);
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(37, 211, 230, 0.08);
  backdrop-filter: blur(14px);
}

.ak-close {
  position: absolute; top: 10px; right: 10px;
  width: 28px; height: 28px; display: grid; place-items: center;
  background: transparent; border: none; color: var(--ink-3);
  font-size: 22px; line-height: 1; cursor: pointer; border-radius: 99px;
  transition: color 0.15s, background 0.15s;
}
.ak-close:hover { color: var(--ink); background: var(--hover-tint); }

.ak-eyebrow {
  display: inline-flex; align-items: center; gap: 8px;
  font-family: 'JetBrains Mono', monospace; font-size: 10px;
  letter-spacing: 0.18em; text-transform: uppercase; color: var(--ink-3);
  margin-bottom: 16px;
}

.ak-banner {
  border-left: 3px solid var(--risk-high);
  background: rgba(248, 113, 113, 0.08);
  padding: 12px 14px; margin-bottom: 18px; border-radius: 2px;
}
.ak-banner.invalid {
  border-left-color: var(--risk-med);
  background: rgba(251, 191, 36, 0.08);
}
.ak-banner-title {
  font-family: 'Geist', sans-serif; font-weight: 500;
  font-size: 16px; letter-spacing: -0.015em; color: var(--ink);
  margin-bottom: 4px;
}
.ak-banner-body { font-size: 12.5px; line-height: 1.5; color: var(--ink-2); }
.ak-eyebrow .dot {
  width: 6px; height: 6px; border-radius: 99px;
  background: var(--accent); box-shadow: 0 0 0 3px rgba(37, 211, 230, 0.18);
}

.ak-title {
  font-family: 'Geist', sans-serif; font-weight: 400;
  font-size: 26px; line-height: 1.1; letter-spacing: -0.025em;
  margin: 0 0 8px;
}
.ak-lede {
  color: var(--ink-2); font-size: 13.5px; line-height: 1.55; margin: 0 0 20px;
}

.ak-field { display: grid; gap: 6px; margin-bottom: 14px; }
.ak-field label {
  font-family: 'JetBrains Mono', monospace; font-size: 10px;
  letter-spacing: 0.18em; text-transform: uppercase; color: var(--ink-3);
}
.ak-field input {
  background: transparent; color: var(--ink);
  border: 1px solid var(--line-2); border-radius: 2px;
  padding: 10px 12px; font-family: inherit; font-size: 13.5px; outline: none;
  transition: border-color 0.15s;
}
.ak-field input::placeholder { color: var(--ink-3); }
.ak-field input:focus { border-color: var(--accent); }
.ak-field input:disabled { opacity: 0.5; cursor: not-allowed; }

.ak-error {
  color: var(--risk-high); font-size: 12px; margin: -6px 0 12px;
}

.ak-cta {
  width: 100%; margin-top: 6px;
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 12px 18px; font-family: 'Geist', sans-serif; font-weight: 500; font-size: 13.5px;
  background: var(--accent); color: var(--on-accent);
  border: none; border-radius: 2px; cursor: pointer;
  transition: background 0.15s;
}
.ak-cta:hover:not(:disabled) { background: var(--accent-2); }
.ak-cta:disabled { opacity: 0.6; cursor: not-allowed; }
.ak-cta .arr { font-family: 'JetBrains Mono', monospace; font-size: 12px; }

.ak-divider {
  display: flex; align-items: center; gap: 12px;
  margin: 18px 0 14px; color: var(--ink-3);
  font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase;
}
.ak-divider::before, .ak-divider::after {
  content: ''; flex: 1; height: 1px; background: var(--line);
}

.ak-link {
  display: block; width: 100%; text-align: center;
  background: transparent; border: none; cursor: pointer;
  color: var(--ink-2); font-size: 12.5px; padding: 6px;
  transition: color 0.15s;
}
.ak-link:hover { color: var(--accent); }
.ak-link:disabled { opacity: 0.5; cursor: not-allowed; }

.ak-note {
  margin: 18px 0 0;
  padding-top: 14px;
  border-top: 1px dashed var(--line);
  font-size: 11.5px; line-height: 1.55; color: var(--ink-3);
  text-align: center;
}
</style>
