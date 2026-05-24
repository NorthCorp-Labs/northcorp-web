/**
 * Shared accessor for /data.json. Fetched once per page-load, cached
 * in a module-level ref so multiple components see the same data and
 * don't re-fetch on every mount.
 */
import { ref } from 'vue'
import type { DataFile } from '../types/data'

const data = ref<DataFile | null>(null)
let loadPromise: Promise<DataFile | null> | null = null

export function useSiteData() {
  if (!loadPromise) {
    loadPromise = fetch('/data.json')
      .then((r) => r.json())
      .then((j: DataFile) => {
        data.value = j
        return j
      })
      .catch((e) => {
        console.warn('data.json failed to load', e)
        return null
      })
  }
  return { data, ready: loadPromise }
}
