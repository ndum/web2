import { ref, watch } from 'vue'

// A ref whose value survives a reload, stored as JSON under the key
export function useLocalStorage(key, initialValue) {
  const stored = localStorage.getItem(key)
  const value = ref(stored === null ? initialValue : parse(stored, initialValue))
  watch(value, (now) => localStorage.setItem(key, JSON.stringify(now)), { deep: true })
  return value
}

// A damaged entry or a value of another type counts as missing, then the initial value applies
function parse(text, initialValue) {
  try {
    const value = JSON.parse(text)
    return typeof value === typeof initialValue ? value : initialValue
  } catch {
    return initialValue
  }
}
