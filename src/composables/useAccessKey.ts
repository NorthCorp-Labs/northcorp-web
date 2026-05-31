import { ref } from 'vue'

const KEY = 'ncl-access-key'
const MODAL_OPEN = ref(false)

export type ModalReason = 'expired' | 'invalid' | null
export const modalReason = ref<ModalReason>(null)

const stored = (typeof localStorage !== 'undefined' && localStorage.getItem(KEY)) || ''
export const accessKey = ref<string>(stored)

export function hasAccessKey(): boolean {
  return !!accessKey.value.trim()
}

export function setAccessKey(k: string) {
  const v = k.trim()
  accessKey.value = v
  if (v) localStorage.setItem(KEY, v)
  else localStorage.removeItem(KEY)
}

export function authHeaders(): Record<string, string> {
  return accessKey.value ? { Authorization: `Bearer ${accessKey.value}` } : {}
}

export function openKeyModal(reason: ModalReason = null) {
  modalReason.value = reason
  MODAL_OPEN.value = true
}
export function closeKeyModal() {
  MODAL_OPEN.value = false
  modalReason.value = null
}
export const isKeyModalOpen = MODAL_OPEN

/** Returns true if a key is present; otherwise opens the modal and returns false. */
export function requireKey(): boolean {
  if (hasAccessKey()) return true
  openKeyModal()
  return false
}

/** Call when the server rejects the current key. Clears it and reopens the modal. */
export function invalidateKey(reason: ModalReason = 'invalid') {
  setAccessKey('')
  openKeyModal(reason)
}
