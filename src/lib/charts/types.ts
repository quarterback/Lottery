export interface ChartSeries {
  key: string
  label: string
  values: number[]
  /** '1' and '2' are the compared systems; 'muted' is background context. */
  tone: '1' | '2' | 'muted'
  /** Gets a label at the end of its line. */
  labelled?: boolean
}
