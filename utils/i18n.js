// Texts for both languages. English is the default.
export const DEFAULT_LANG = 'en'

export const TEXTS = {
  en: {
    title: 'Storage',
    loading: 'Loading…',
    freeOf: 'free of',
    error: 'Error',
    noData: 'the watch returned no storage data',
    system: 'System',
    app: 'Apps',
    watchface: 'Watch faces',
    music: 'Music',
    other: 'Other',
    free: 'Free',
    switchTo: 'Slovenčina',
    details: 'Details',
  },
  sk: {
    title: 'Úložisko',
    loading: 'Načítavam…',
    freeOf: 'voľné z',
    error: 'Chyba',
    noData: 'hodinky nevrátili údaje o pamäti',
    system: 'Systém',
    app: 'Aplikácie',
    watchface: 'Ciferníky',
    music: 'Hudba',
    other: 'Ostatné',
    free: 'Voľné',
    switchTo: 'English',
    details: 'Detail',
  },
}

export function normalizeLang(lang) {
  return Object.prototype.hasOwnProperty.call(TEXTS, lang) ? lang : DEFAULT_LANG
}

export function nextLang(lang) {
  return normalizeLang(lang) === 'en' ? 'sk' : 'en'
}
