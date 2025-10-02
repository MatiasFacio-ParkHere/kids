import { memo } from 'react';

interface KeyDisplayProps {
  lastPressedKey: string | null;
  isPressed: boolean;
}

export const KeyDisplay = memo<KeyDisplayProps>(({ lastPressedKey, isPressed }) => {
  const getDisplayCharacter = () => {
    if (!lastPressedKey) return '';
    
    // Handle special keys with more readable display names
    const specialKeyMappings: Record<string, string> = {
      'Space': '␣',
      'Enter': '↵',
      'Backspace': '⌫',
      'Tab': '⇥',
      'Escape': 'ESC',
      'ShiftLeft': '⇧',
      'ShiftRight': '⇧',
      'ControlLeft': '⌃',
      'AltLeft': '⌥',
      'AltRight': '⌥',
      'MetaLeft': '⌘',
      'MetaRight': '⌘',
      'CapsLock': '⇪',
      'ArrowLeft': '←',
      'ArrowRight': '→',
      'ArrowUp': '↑',
      'ArrowDown': '↓',
      'F1': 'F1',
      'F2': 'F2',
      'F3': 'F3',
      'F4': 'F4',
      'F5': 'F5',
      'F6': 'F6',
      'F7': 'F7',
      'F8': 'F8',
      'F9': 'F9',
      'F10': 'F10',
      'F11': 'F11',
      'F12': 'F12',
    };

    // Check if it's a special key
    if (specialKeyMappings[lastPressedKey]) {
      return specialKeyMappings[lastPressedKey];
    }

    // Handle letter keys (KeyA -> A)
    if (lastPressedKey.startsWith('Key')) {
      return lastPressedKey.replace('Key', '').toUpperCase();
    }

    // Handle digit keys (Digit1 -> 1)
    if (lastPressedKey.startsWith('Digit')) {
      return lastPressedKey.replace('Digit', '');
    }

    // Handle other common keys
    const otherMappings: Record<string, string> = {
      'Backquote': '^',
      'Minus': 'ß',
      'Equal': '´',
      'BracketLeft': 'ü',
      'BracketRight': '+',
      'Semicolon': 'ö',
      'Quote': 'ä',
      'Backslash': '#',
      'IntlBackslash': '<',
      'Comma': ',',
      'Period': '.',
      'Slash': '-',
    };

    if (otherMappings[lastPressedKey]) {
      return otherMappings[lastPressedKey];
    }

    // Fallback to the key ID itself
    return lastPressedKey;
  };

  return (
    <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl shadow-xl p-6">
      {/* Large square in the center */}
      <div className="flex-1 flex items-center justify-center w-full max-w-sm">
        <div 
          className={`w-[210px] h-[210px] flex items-center justify-center rounded-2xl border-4 transition-all duration-200 shadow-2xl ${
            isPressed 
              ? 'bg-yellow-400 border-yellow-500 shadow-yellow-400/50' 
              : 'bg-gray-600 border-gray-500'
          }`}
        >
          {lastPressedKey ? (
            <span 
              className={`font-bold select-none transition-all duration-200 ${
                isPressed ? 'text-black' : 'text-white'
              }`}
              style={{ 
                fontSize: '8rem', // Much larger - 8rem instead of 4rem
                lineHeight: '1',
                textShadow: isPressed ? 'none' : '4px 4px 8px rgba(0,0,0,0.7)'
              }}
            >
              {getDisplayCharacter()}
            </span>
          ) : (
            <div className="text-center">
              <div className="text-6xl mb-2">⌨️</div>
              <span className="text-gray-400 text-lg font-medium">
                Press any key
              </span>
            </div>
          )}
        </div>
      </div>
      
      {/* Key info at the bottom */}
      {lastPressedKey && (
        <div className="mt-6 text-center">
          <span className="text-base text-gray-400 font-mono bg-gray-800 px-3 py-1 rounded-lg">
            {lastPressedKey}
          </span>
        </div>
      )}
    </div>
  );
});
