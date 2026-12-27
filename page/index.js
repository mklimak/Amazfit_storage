import { createWidget, widget, prop, align, setStatusBarVisible } from '@zos/ui'
import { getDiskInfo } from '@zos/device'
import { segments, widths, formatBytes } from '../utils/disk'

const BAR = { x: 27, y: 160, w: 336, h: 30 }
const ROWS = {
  system: { name: 'Systém', color: 0x8e8e93 },
  app: { name: 'Aplikácie', color: 0x0a84ff },
  watchface: { name: 'Ciferníky', color: 0xbf5af2 },
  music: { name: 'Hudba', color: 0xff9f0a },
  other: { name: 'Ostatné', color: 0x636366 },
  free: { name: 'Voľné', color: 0x30d158 },
}

function text(x, y, w, h, size, color, value, alignH = align.CENTER_H) {
  return createWidget(widget.TEXT, {
    x, y, w, h,
    text_size: size, color, text: value,
    align_h: alignH, align_v: align.CENTER_V,
  })
}

function rect(x, y, w, h, color) {
  return createWidget(widget.FILL_RECT, { x, y, w, h, color })
}

function draw(info, freeText, totalText) {
  const parts = segments(info)
  freeText.setProperty(prop.MORE, { x: 0, y: 42, w: 390, h: 72, text: formatBytes(info.free) })
  totalText.setProperty(prop.MORE, {
    x: 0, y: 114, w: 390, h: 30, text: `voľné z ${formatBytes(info.total)}`,
  })

  let x = BAR.x
  widths(parts, BAR.w).forEach((w, i) => {
    if (!w) return
    rect(x, BAR.y, w, BAR.h, ROWS[parts[i].key].color)
    x += w
  })

  // „Ostatné“ sa vypíše len vtedy, keď niečo zostáva.
  parts
    .filter((part) => part.key !== 'other' || part.bytes > 0)
    .forEach((part, i) => {
      const y = 208 + i * 36
      const row = ROWS[part.key]
      rect(45, y + 11, 14, 14, row.color)
      text(70, y, 150, 36, 23, 0xffffff, row.name, align.LEFT)
      text(200, y, 145, 36, 23, 0xc7c7cc, formatBytes(part.bytes), align.RIGHT)
    })
}

Page({
  build() {
    try {
      setStatusBarVisible(false)
    } catch (e) {
      console.log('lišta', e)
    }

    // Najprv to, čo nezávisí od dát, aby obrazovka nikdy neostala tmavá.
    text(0, 14, 390, 28, 20, 0x8e8e93, 'Úložisko')
    const freeText = text(0, 42, 390, 72, 56, 0xffffff, '--')
    const totalText = text(0, 114, 390, 30, 22, 0x8e8e93, 'Načítavam…')

    try {
      const info = getDiskInfo()
      if (!info || !info.total) throw new Error('hodinky nevrátili údaje o pamäti')
      draw(info, freeText, totalText)
    } catch (e) {
      console.log('pamäť', e && e.stack ? e.stack : e)
      totalText.setProperty(prop.MORE, { x: 0, y: 114, w: 390, h: 30, color: 0xff453a, text: 'Chyba' })
      text(20, 180, 350, 120, 18, 0xff453a, String((e && e.message) || e))
    }
  },
})
