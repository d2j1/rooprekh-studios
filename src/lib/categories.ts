export const CATEGORIES = [
  { value: 'deities', label: 'Idols & murtis' },
  { value: 'portraits', label: 'Portraits' },
  { value: 'keepsakes', label: 'Keepsakes' },
  { value: 'corporate', label: 'For companies' },
] as const

export type CategoryValue = (typeof CATEGORIES)[number]['value']
