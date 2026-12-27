// Settings and colours shared by the page and the widget.
import { LocalStorage } from '@zos/storage'
import { DEFAULT_LANG, normalizeLang } from './i18n'

export const COLORS = {
  system: 0x8e8e93,
  app: 0x0a84ff,
  watchface: 0xbf5af2,
  music: 0xff9f0a,
  other: 0x636366,
  free: 0x30d158,
}

let store

// Storage must never take the screen down: without it the app stays in English.
export function loadLang() {
  try {
    if (!store) store = new LocalStorage()
    return normalizeLang(store.getItem('lang', DEFAULT_LANG))
  } catch (e) {
    console.log('lang', e)
    return DEFAULT_LANG
  }
}

export function saveLang(lang) {
  try {
    store.setItem('lang', lang)
  } catch (e) {
    console.log('lang', e)
  }
}
