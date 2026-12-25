import { STORAGE_KEY } from '../constants/modules.js'

export const storageService = {
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : null
    } catch (err) {
      console.error('Gagal membaca localStorage:', err)
      return null
    }
  },

  save(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (err) {
      console.error('Gagal menyimpan ke localStorage:', err)
    }
  },

  clear() {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (err) {
      console.error('Gagal menghapus localStorage:', err)
    }
  },
}
