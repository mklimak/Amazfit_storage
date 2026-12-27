import { createWidget, widget, prop, align, setStatusBarVisible } from '@zos/ui'
import { getDiskInfo } from '@zos/device'
import { LocalStorage } from '@zos/storage'
import { segments, widths, formatBytes } from '../utils/disk'
import { TEXTS, DEFAULT_LANG, normalizeLang, nextLang } from '../utils/i18n'

const BAR = { x: 27, y: 154, w: 336, h: 30 }
const ROW = { y: 192, h: 33 }
const BUTTON = { x: 95, y: 394, w: 200, h: 46 }
const COLORS = {
  system: 0x8e8e93,
  app: 0x0a84ff,
  watchface: 0xbf5af2,
  music: 0xff9f0a,
  other: 0x636366,
  free: 0x30d158,
}

let store

// Storage must never take the page down: without it the app stays in English.
function loadLang() {
  try {
    if (!store) store = new LocalStorage()
    return normalizeLang(store.getItem('lang', DEFAULT_LANG))
  } catch (e) {
    console.log('lang', e)
    return DEFAULT_LANG
  }
}

function saveLang(lang) {
  try {
    store.setItem('lang', lang)
  } catch (e) {
    console.log('lang', e)
  }
}

// Creates a text widget and returns a function that replaces its text.
function text(x, y, w, h, size, color, value, alignH = align.CENTER_H) {
  const item = createWidget(widget.TEXT, {
    x, y, w, h,
    text_size: size, color, text: value,
    align_h: alignH, align_v: align.CENTER_V,
  })
  return (next, col = color) => item.setProperty(prop.MORE, { x, y, w, h, color: col, text: next })
}

function rect(x, y, w, h, color) {
  return createWidget(widget.FILL_RECT, { x, y, w, h, color })
}

// Draws the bar and the rows; returns the labels which depend on the language.
function draw(info) {
  const parts = segments(info)

  let x = BAR.x
  widths(parts, BAR.w).forEach((w, i) => {
    if (!w) return
    rect(x, BAR.y, w, BAR.h, COLORS[parts[i].key])
    x += w
  })

  // "Other" is listed only when something is left over.
  return parts
    .filter((part) => part.key !== 'other' || part.bytes > 0)
    .map((part, i) => {
      const y = ROW.y + i * ROW.h
      rect(45, y + 10, 14, 14, COLORS[part.key])
      const setName = text(70, y, 150, ROW.h, 23, 0xffffff, '', align.LEFT)
      text(200, y, 145, ROW.h, 23, 0xc7c7cc, formatBytes(part.bytes), align.RIGHT)
      return { key: part.key, setName }
    })
}

Page({
  build() {
    try {
      setStatusBarVisible(false)
    } catch (e) {
      console.log('status bar', e)
    }

    let lang = loadLang()

    // Draw what does not depend on the data first, so the screen is never blank.
    const setTitle = text(0, 12, 390, 28, 20, 0x8e8e93, TEXTS[lang].title)
    const setFree = text(0, 40, 390, 70, 56, 0xffffff, '--')
    const setSubtitle = text(0, 110, 390, 30, 22, 0x8e8e93, TEXTS[lang].loading)

    let info = null
    let failure = null
    let rows = []
    let setError = null

    try {
      info = getDiskInfo()
      if (!info || !info.total) {
        info = null
        failure = 'noData'
      } else {
        rows = draw(info)
        setFree(formatBytes(info.free))
      }
    } catch (e) {
      console.log('storage', e && e.stack ? e.stack : e)
      info = null
      failure = String((e && e.message) || e)
    }
    if (failure) setError = text(20, 180, 350, 120, 18, 0xff453a, '')

    const apply = () => {
      const t = TEXTS[lang]
      setTitle(t.title)
      if (failure) {
        setSubtitle(t.error, 0xff453a)
        setError(failure === 'noData' ? t.noData : failure)
      } else {
        setSubtitle(`${t.freeOf} ${formatBytes(info.total)}`)
      }
      rows.forEach((row) => row.setName(t[row.key]))
    }
    apply()

    const button = createWidget(widget.BUTTON, {
      ...BUTTON,
      radius: BUTTON.h / 2,
      normal_color: 0x1c1c1e, press_color: 0x3a3a3c,
      text_size: 22, color: 0xffffff,
      text: TEXTS[lang].switchTo,
      click_func: () => {
        lang = nextLang(lang)
        saveLang(lang)
        apply()
        button.setProperty(prop.MORE, { ...BUTTON, text: TEXTS[lang].switchTo })
      },
    })
  },
})
