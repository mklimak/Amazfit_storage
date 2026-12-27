import { createWidget, widget, prop, align } from '@zos/ui'
import { getDiskInfo } from '@zos/device'
import { push } from '@zos/router'
import { segments, widths, formatBytes } from '../utils/disk'
import { TEXTS } from '../utils/i18n'
import { COLORS, loadLang } from '../utils/settings'

const BAR = { x: 35, y: 252, w: 320, h: 34 }
const BUTTON = { x: 95, y: 334, w: 200, h: 58 }

// Creates a text widget and returns a function that replaces its text.
function text(y, h, size, color, value) {
  const box = { x: 0, y, w: 390, h }
  const item = createWidget(widget.TEXT, {
    ...box,
    text_size: size, color, text: value,
    align_h: align.CENTER_H, align_v: align.CENTER_V,
  })
  return (next, col = color) => item.setProperty(prop.MORE, { ...box, color: col, text: next })
}

SecondaryWidget({
  build() {
    this.setTitle = text(56, 36, 26, 0x8e8e93, '')
    this.setFree = text(104, 86, 68, 0xffffff, '--')
    this.setSubtitle = text(196, 34, 24, 0x8e8e93, '')
    this.bar = []
    this.button = createWidget(widget.BUTTON, {
      ...BUTTON,
      radius: BUTTON.h / 2,
      normal_color: 0x1c1c1e, press_color: 0x3a3a3c,
      text_size: 24, color: 0xffffff, text: '',
      click_func: () => push({ url: 'page/index' }),
    })
    this.refresh()
  },

  // The language or the free space may have changed since the widget was last shown.
  onResume() {
    this.refresh()
  },

  refresh() {
    if (!this.button) return
    const t = TEXTS[loadLang()]
    this.setTitle(t.title)
    this.button.setProperty(prop.MORE, { ...BUTTON, text: t.details })

    let info = null
    try {
      info = getDiskInfo()
    } catch (e) {
      console.log('storage', e && e.stack ? e.stack : e)
    }
    if (!info || !info.total) {
      this.setFree('--')
      this.setSubtitle(t.error, 0xff453a)
      return
    }
    this.setFree(formatBytes(info.free))
    this.setSubtitle(`${t.freeOf} ${formatBytes(info.total)}`)
    this.drawBar(segments(info))
  },

  // Segment widgets are created on first use and only resized afterwards.
  drawBar(parts) {
    let x = BAR.x
    widths(parts, BAR.w).forEach((w, i) => {
      const box = { x, y: BAR.y, w, h: BAR.h, color: COLORS[parts[i].key] }
      if (this.bar[i]) this.bar[i].setProperty(prop.MORE, box)
      else this.bar[i] = createWidget(widget.FILL_RECT, box)
      x += w
    })
  },
})
