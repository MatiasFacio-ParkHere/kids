export interface KeyData {
  id: string;
  label: string;
  displayLabel: string;
  width: number;
  keyCode?: string;
  altLabel?: string;
}

export interface KeyboardRow {
  keys: KeyData[];
}

export interface KeyboardLayout {
  rows: KeyboardRow[];
}