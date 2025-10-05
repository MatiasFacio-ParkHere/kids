import { useCallback } from 'react';

export const useTextToSpeech = () => {
  const speakKey = useCallback((keyId: string) => {
    // Check if speech synthesis is supported
    if (!('speechSynthesis' in window)) {
      console.warn('Speech synthesis is not supported in this browser');
      return;
    }

    // Get the text to speak based on the key
    const getTextToSpeak = (keyId: string): string => {
      // Handle special keys with Spanish spoken names
      const specialKeyMappings: Record<string, string> = {
        'Space': 'espacio',
        'Enter': 'enter',
        'Backspace': 'retroceso',
        'Tab': 'tabulador',
        'Escape': 'escape',
        'ShiftLeft': 'mayúsculas izquierda',
        'ShiftRight': 'mayúsculas derecha',
        'ControlLeft': 'control izquierda',
        'AltLeft': 'alt izquierda',
        'AltRight': 'alt derecha',
        'MetaLeft': 'comando izquierda',
        'MetaRight': 'comando derecha',
        'CapsLock': 'bloqueo mayúsculas',
        'ArrowLeft': 'flecha izquierda',
        'ArrowRight': 'flecha derecha',
        'ArrowUp': 'flecha arriba',
        'ArrowDown': 'flecha abajo',
        'F1': 'efe uno',
        'F2': 'efe dos',
        'F3': 'efe tres',
        'F4': 'efe cuatro',
        'F5': 'efe cinco',
        'F6': 'efe seis',
        'F7': 'efe siete',
        'F8': 'efe ocho',
        'F9': 'efe nueve',
        'F10': 'efe diez',
        'F11': 'efe once',
        'F12': 'efe doce',
      };

      // Check if it's a special key
      if (specialKeyMappings[keyId]) {
        return specialKeyMappings[keyId];
      }

      // Handle letter keys (KeyA -> A)
      if (keyId.startsWith('Key')) {
        return keyId.replace('Key', '').toLowerCase();
      }

      // Handle digit keys (Digit1 -> uno, etc.)
      if (keyId.startsWith('Digit')) {
        const digitMappings: Record<string, string> = {
          '0': 'cero',
          '1': 'uno',
          '2': 'dos',
          '3': 'tres',
          '4': 'cuatro',
          '5': 'cinco',
          '6': 'seis',
          '7': 'siete',
          '8': 'ocho',
          '9': 'nueve',
        };
        const digit = keyId.replace('Digit', '');
        return digitMappings[digit] || digit;
      }

      // Handle other common keys with German layout in Spanish
      const germanKeyMappings: Record<string, string> = {
        'Backquote': 'acento circunflejo',
        'Minus': 'eszett', // ß
        'Equal': 'tilde',
        'BracketLeft': 'u con diéresis', // ü
        'BracketRight': 'más',
        'Semicolon': 'o con diéresis', // ö
        'Quote': 'a con diéresis', // ä
        'Backslash': 'almohadilla',
        'IntlBackslash': 'menor que',
        'Comma': 'coma',
        'Period': 'punto',
        'Slash': 'guión',
      };

      if (germanKeyMappings[keyId]) {
        return germanKeyMappings[keyId];
      }

      // Fallback to the key ID itself
      return keyId.toLowerCase();
    };

    const textToSpeak = getTextToSpeak(keyId);
    
    // Create a new speech synthesis utterance
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    
    // Configure speech settings
    utterance.rate = 1.2; // Slightly faster than normal
    utterance.pitch = 1.0; // Normal pitch
    utterance.volume = 0.8; // Slightly quieter than max
    
    // Try to use a Spanish voice
    const voices = speechSynthesis.getVoices();
    const preferredVoice = voices.find(voice => 
      voice.lang.startsWith('es') && 
      (voice.name.includes('Diego') || voice.name.includes('Mónica') || voice.name.includes('Jorge') || voice.name.includes('Spanish'))
    ) || voices.find(voice => voice.lang.startsWith('es')); // Fallback to any Spanish voice
    
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    // Cancel any existing speech and speak the new text
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  }, []);

  return { speakKey };
};