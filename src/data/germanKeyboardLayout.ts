import type { KeyboardLayout } from '../types/keyboard.js';

export const germanKeyboardLayout: KeyboardLayout = {
  rows: [
    // Function row
    {
      keys: [
        { id: 'Escape', label: 'Escape', displayLabel: 'esc', width: 1, keyCode: 'Escape' },
        { id: 'F1', label: 'F1', displayLabel: 'F1', width: 1, keyCode: 'F1' },
        { id: 'F2', label: 'F2', displayLabel: 'F2', width: 1, keyCode: 'F2' },
        { id: 'F3', label: 'F3', displayLabel: 'F3', width: 1, keyCode: 'F3' },
        { id: 'F4', label: 'F4', displayLabel: 'F4', width: 1, keyCode: 'F4' },
        { id: 'F5', label: 'F5', displayLabel: 'F5', width: 1, keyCode: 'F5' },
        { id: 'F6', label: 'F6', displayLabel: 'F6', width: 1, keyCode: 'F6' },
        { id: 'F7', label: 'F7', displayLabel: 'F7', width: 1, keyCode: 'F7' },
        { id: 'F8', label: 'F8', displayLabel: 'F8', width: 1, keyCode: 'F8' },
        { id: 'F9', label: 'F9', displayLabel: 'F9', width: 1, keyCode: 'F9' },
        { id: 'F10', label: 'F10', displayLabel: 'F10', width: 1, keyCode: 'F10' },
        { id: 'F11', label: 'F11', displayLabel: 'F11', width: 1, keyCode: 'F11' },
        { id: 'F12', label: 'F12', displayLabel: 'F12', width: 1, keyCode: 'F12' },
      ]
    },
    // Number row
    {
      keys: [
        { id: 'Backquote', label: '^', displayLabel: '^', width: 1, keyCode: 'Backquote', altLabel: '°' },
        { id: 'Digit1', label: '1', displayLabel: '1', width: 1, keyCode: 'Digit1', altLabel: '!' },
        { id: 'Digit2', label: '2', displayLabel: '2', width: 1, keyCode: 'Digit2', altLabel: '"' },
        { id: 'Digit3', label: '3', displayLabel: '3', width: 1, keyCode: 'Digit3', altLabel: '§' },
        { id: 'Digit4', label: '4', displayLabel: '4', width: 1, keyCode: 'Digit4', altLabel: '$' },
        { id: 'Digit5', label: '5', displayLabel: '5', width: 1, keyCode: 'Digit5', altLabel: '%' },
        { id: 'Digit6', label: '6', displayLabel: '6', width: 1, keyCode: 'Digit6', altLabel: '&' },
        { id: 'Digit7', label: '7', displayLabel: '7', width: 1, keyCode: 'Digit7', altLabel: '/' },
        { id: 'Digit8', label: '8', displayLabel: '8', width: 1, keyCode: 'Digit8', altLabel: '(' },
        { id: 'Digit9', label: '9', displayLabel: '9', width: 1, keyCode: 'Digit9', altLabel: ')' },
        { id: 'Digit0', label: '0', displayLabel: '0', width: 1, keyCode: 'Digit0', altLabel: '=' },
        { id: 'Minus', label: 'ß', displayLabel: 'ß', width: 1, keyCode: 'Minus', altLabel: '?' },
        { id: 'Equal', label: '´', displayLabel: '´', width: 1, keyCode: 'Equal', altLabel: '`' },
        { id: 'Backspace', label: 'Backspace', displayLabel: '⌫', width: 2, keyCode: 'Backspace' },
      ]
    },
    // QWERTY row
    {
      keys: [
        { id: 'Tab', label: 'Tab', displayLabel: '⇥', width: 1.5, keyCode: 'Tab' },
        { id: 'KeyQ', label: 'q', displayLabel: 'Q', width: 1, keyCode: 'KeyQ' },
        { id: 'KeyW', label: 'w', displayLabel: 'W', width: 1, keyCode: 'KeyW' },
        { id: 'KeyE', label: 'e', displayLabel: 'E', width: 1, keyCode: 'KeyE' },
        { id: 'KeyR', label: 'r', displayLabel: 'R', width: 1, keyCode: 'KeyR' },
        { id: 'KeyT', label: 't', displayLabel: 'T', width: 1, keyCode: 'KeyT' },
        { id: 'KeyZ', label: 'z', displayLabel: 'Z', width: 1, keyCode: 'KeyZ' },
        { id: 'KeyU', label: 'u', displayLabel: 'U', width: 1, keyCode: 'KeyU' },
        { id: 'KeyI', label: 'i', displayLabel: 'I', width: 1, keyCode: 'KeyI' },
        { id: 'KeyO', label: 'o', displayLabel: 'O', width: 1, keyCode: 'KeyO' },
        { id: 'KeyP', label: 'p', displayLabel: 'P', width: 1, keyCode: 'KeyP' },
        { id: 'BracketLeft', label: 'ü', displayLabel: 'Ü', width: 1, keyCode: 'BracketLeft' },
        { id: 'BracketRight', label: '+', displayLabel: '+', width: 1, keyCode: 'BracketRight', altLabel: '*' },
        { id: 'Enter', label: 'Enter', displayLabel: '↵', width: 1.5, keyCode: 'Enter' },
      ]
    },
    // ASDF row
    {
      keys: [
        { id: 'CapsLock', label: 'CapsLock', displayLabel: '⇪', width: 1.75, keyCode: 'CapsLock' },
        { id: 'KeyA', label: 'a', displayLabel: 'A', width: 1, keyCode: 'KeyA' },
        { id: 'KeyS', label: 's', displayLabel: 'S', width: 1, keyCode: 'KeyS' },
        { id: 'KeyD', label: 'd', displayLabel: 'D', width: 1, keyCode: 'KeyD' },
        { id: 'KeyF', label: 'f', displayLabel: 'F', width: 1, keyCode: 'KeyF' },
        { id: 'KeyG', label: 'g', displayLabel: 'G', width: 1, keyCode: 'KeyG' },
        { id: 'KeyH', label: 'h', displayLabel: 'H', width: 1, keyCode: 'KeyH' },
        { id: 'KeyJ', label: 'j', displayLabel: 'J', width: 1, keyCode: 'KeyJ' },
        { id: 'KeyK', label: 'k', displayLabel: 'K', width: 1, keyCode: 'KeyK' },
        { id: 'KeyL', label: 'l', displayLabel: 'L', width: 1, keyCode: 'KeyL' },
        { id: 'Semicolon', label: 'ö', displayLabel: 'Ö', width: 1, keyCode: 'Semicolon' },
        { id: 'Quote', label: 'ä', displayLabel: 'Ä', width: 1, keyCode: 'Quote' },
        { id: 'Backslash', label: '#', displayLabel: '#', width: 1, keyCode: 'Backslash', altLabel: "'" },
      ]
    },
    // YXCV row
    {
      keys: [
        { id: 'ShiftLeft', label: 'Shift', displayLabel: '⇧', width: 1.25, keyCode: 'ShiftLeft' },
        { id: 'IntlBackslash', label: '<', displayLabel: '<', width: 1, keyCode: 'IntlBackslash', altLabel: '>' },
        { id: 'KeyY', label: 'y', displayLabel: 'Y', width: 1, keyCode: 'KeyY' },
        { id: 'KeyX', label: 'x', displayLabel: 'X', width: 1, keyCode: 'KeyX' },
        { id: 'KeyC', label: 'c', displayLabel: 'C', width: 1, keyCode: 'KeyC' },
        { id: 'KeyV', label: 'v', displayLabel: 'V', width: 1, keyCode: 'KeyV' },
        { id: 'KeyB', label: 'b', displayLabel: 'B', width: 1, keyCode: 'KeyB' },
        { id: 'KeyN', label: 'n', displayLabel: 'N', width: 1, keyCode: 'KeyN' },
        { id: 'KeyM', label: 'm', displayLabel: 'M', width: 1, keyCode: 'KeyM' },
        { id: 'Comma', label: ',', displayLabel: ',', width: 1, keyCode: 'Comma', altLabel: ';' },
        { id: 'Period', label: '.', displayLabel: '.', width: 1, keyCode: 'Period', altLabel: ':' },
        { id: 'Slash', label: '-', displayLabel: '-', width: 1, keyCode: 'Slash', altLabel: '_' },
        { id: 'ShiftRight', label: 'Shift', displayLabel: '⇧', width: 2.75, keyCode: 'ShiftRight' },
      ]
    },
    // Space row
    {
      keys: [
        { id: 'ControlLeft', label: 'Control', displayLabel: '⌃', width: 1.25, keyCode: 'ControlLeft' },
        { id: 'AltLeft', label: 'Alt', displayLabel: '⌥', width: 1.25, keyCode: 'AltLeft' },
        { id: 'MetaLeft', label: 'Meta', displayLabel: '⌘', width: 1.25, keyCode: 'MetaLeft' },
        { id: 'Space', label: 'Space', displayLabel: '', width: 6.25, keyCode: 'Space' },
        { id: 'MetaRight', label: 'Meta', displayLabel: '⌘', width: 1.25, keyCode: 'MetaRight' },
        { id: 'AltRight', label: 'Alt', displayLabel: '⌥', width: 1.25, keyCode: 'AltRight' },
        { id: 'ArrowLeft', label: 'ArrowLeft', displayLabel: '←', width: 1, keyCode: 'ArrowLeft' },
        { id: 'ArrowUp', label: 'ArrowUp', displayLabel: '↑', width: 1, keyCode: 'ArrowUp' },
        { id: 'ArrowDown', label: 'ArrowDown', displayLabel: '↓', width: 1, keyCode: 'ArrowDown' },
        { id: 'ArrowRight', label: 'ArrowRight', displayLabel: '→', width: 1, keyCode: 'ArrowRight' },
      ]
    }
  ]
};