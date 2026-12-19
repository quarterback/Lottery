export type MenuItem = { label: string; onselect?: () => void; href?: string } | { separator: true }

export type PickerGroup = { label: string; items: { kind: string; name: string; blurb: string }[] }
