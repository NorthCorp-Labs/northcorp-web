import { ref } from 'vue'

/**
 * Posts a form to Netlify Forms (the site's host). Each form name must also be declared
 * as a static, hidden form in index.html so Netlify registers it at deploy time.
 * Submissions appear under Forms in the Netlify dashboard and can be emailed from there.
 *
 * Posts go to /index.html, not /: on this site a POST to / returns 404 (the SPA catch-all
 * redirect gets in the way), while the static file path reaches Netlify's form handler.
 */
const ENDPOINT = '/index.html'

export function useFormSubmit(formName: string) {
  const state = ref<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function submit(fields: Record<string, string | File | null | undefined>) {
    state.value = 'sending'
    const hasFile = Object.values(fields).some((v) => v instanceof File)
    try {
      let res: Response
      if (hasFile) {
        const fd = new FormData()
        fd.append('form-name', formName)
        for (const [k, v] of Object.entries(fields)) if (v != null) fd.append(k, v)
        res = await fetch(ENDPOINT, { method: 'POST', body: fd })
      } else {
        const body = new URLSearchParams({ 'form-name': formName })
        for (const [k, v] of Object.entries(fields)) if (v != null) body.append(k, String(v))
        res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString(),
        })
      }
      if (!res.ok) throw new Error(String(res.status))
      state.value = 'sent'
    } catch {
      state.value = 'error'
    }
  }

  return { state, submit, reset: () => (state.value = 'idle') }
}
