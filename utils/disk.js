// Čisté výpočty bez závislosti na Zepp OS (dajú sa testovať v Node). Všetko je v bajtoch.

const PARTS = ['system', 'app', 'watchface', 'music']

// Rozdelí celkovú kapacitu na časti. Čo nepatrí do žiadnej z nich ani do voľného miesta, je „other“.
export function segments(info) {
  const num = (v) => (typeof v === 'number' && v > 0 ? v : 0)
  const out = PARTS.map((key) => ({ key, bytes: num(info[key]) }))
  const used = out.reduce((sum, part) => sum + part.bytes, 0)
  const free = num(info.free)
  out.push({ key: 'other', bytes: Math.max(0, num(info.total) - free - used) })
  out.push({ key: 'free', bytes: free })
  return out
}

// Šírky dielov pruhu; spolu dajú presne `width` a nenulová časť má aspoň 2 body.
export function widths(parts, width) {
  const total = parts.reduce((sum, part) => sum + part.bytes, 0)
  if (!total) return parts.map(() => 0)
  const out = parts.map((part) => (part.bytes ? Math.max(2, Math.round((width * part.bytes) / total)) : 0))
  const biggest = out.indexOf(Math.max(...out))
  out[biggest] += width - out.reduce((sum, w) => sum + w, 0)
  return out
}

export function formatBytes(bytes) {
  const KB = 1024
  const MB = KB * 1024
  const GB = MB * 1024
  if (bytes >= GB) return `${(bytes / GB).toFixed(2)} GB`
  if (bytes >= MB) return `${(bytes / MB).toFixed(bytes >= 100 * MB ? 0 : 1)} MB`
  if (bytes >= KB) return `${Math.round(bytes / KB)} kB`
  return `${bytes} B`
}
