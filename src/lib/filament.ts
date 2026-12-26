export const MATERIALS = [
  { value: 'pla', label: 'PLA' },
  { value: 'pla-plus', label: 'PLA+' },
  { value: 'silk-pla', label: 'Silk PLA' },
  { value: 'petg', label: 'PETG' },
  { value: 'abs', label: 'ABS' },
  { value: 'asa', label: 'ASA' },
  { value: 'tpu', label: 'TPU (flexible)' },
] as const

export type MaterialValue = (typeof MATERIALS)[number]['value']
export const materialLabel = (v: string) => MATERIALS.find((m) => m.value === v)?.label ?? v

/** 1000 → "1 kg", 250 → "250 g" */
export const formatWeight = (g: number) => (g >= 1000 ? `${g / 1000} kg` : `${g} g`)
