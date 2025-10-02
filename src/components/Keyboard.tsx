import { useState, useEffect, useCallback } from 'react';
import { Key } from './Key.js';
import { KeyDisplay } from './KeyDisplay.js';
import { germanKeyboardLayout } from '../data/germanKeyboardLayout.js';
import { useKeyboardAudio } from '../hooks/useKeyboardAudio.js';
import type { KeyData } from '../types/keyboard.js';

interface KeyboardProps {}

export const Keyboard = ({}: KeyboardProps) => {
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [lastPressedKey, setLastPressedKey] = useState<string | null>(null);
  const [isDisplayPressed, setIsDisplayPressed] = useState(false);
  const { playKeySound } = useKeyboardAudio();

  // Create a map from keyCode to keyId for easier lookup
  const keyCodeToIdMap = new Map<string, string>();
  germanKeyboardLayout.rows.forEach(row => {
    row.keys.forEach(key => {
      if (key.keyCode) {
        keyCodeToIdMap.set(key.keyCode, key.id);
      }
    });
  });

  const handleKeyPress = useCallback((keyId: string, keyType: 'normal' | 'space' | 'modifier', keyIdForSound: string) => {
    setPressedKeys(prev => new Set([...prev, keyId]));
    setLastPressedKey(keyId);
    setIsDisplayPressed(true);
    playKeySound(keyType, keyIdForSound);

    // Remove the pressed state after a short delay
    setTimeout(() => {
      setPressedKeys(prev => {
        const newSet = new Set(prev);
        newSet.delete(keyId);
        return newSet;
      });
      setIsDisplayPressed(false);
    }, 300);
  }, [playKeySound]);

  const handlePhysicalKeyDown = useCallback((event: KeyboardEvent) => {
    const keyId = keyCodeToIdMap.get(event.code);
    if (keyId) {
      event.preventDefault();
      const keyType = keyId === 'Space' ? 'space' 
        : ['ShiftLeft', 'ShiftRight', 'ControlLeft', 'AltLeft', 'MetaLeft', 'MetaRight', 'AltRight', 'CapsLock', 'Tab', 'Backspace', 'Enter'].includes(keyId) 
        ? 'modifier' 
        : 'normal';
      handleKeyPress(keyId, keyType, keyId);
    }
  }, [keyCodeToIdMap, handleKeyPress]);

  useEffect(() => {
    window.addEventListener('keydown', handlePhysicalKeyDown);
    return () => {
      window.removeEventListener('keydown', handlePhysicalKeyDown);
    };
  }, [handlePhysicalKeyDown]);

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 flex p-4 overflow-hidden">
      {/* Left side - Key Display */}
      <div className="w-96 flex-shrink-0 mr-8">
        <KeyDisplay 
          lastPressedKey={lastPressedKey} 
          isPressed={isDisplayPressed}
        />
      </div>
      
      {/* Right side - Main content */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="mb-4 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 drop-shadow-lg">
            MacBook Air German Keyboard
          </h1>
          <p className="text-gray-200 text-sm sm:text-base">
            Click keys or use your physical keyboard to hear sounds and see visual feedback
          </p>
        </div>
        
        <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-4 sm:p-6 md:p-8 rounded-2xl shadow-2xl border border-gray-600 max-w-full max-h-full overflow-auto">
          <div className="space-y-2 sm:space-y-3 md:space-y-4">
            {germanKeyboardLayout.rows.map((row, rowIndex) => (
              <div 
                key={rowIndex} 
                className="flex items-center gap-2 sm:gap-3 md:gap-4 justify-center"
                style={{
                  paddingLeft: rowIndex === 2 ? '0rem' : 
                             rowIndex === 3 ? '0.5rem' : 
                             rowIndex === 4 ? '0.25rem' : '0'
                }}
              >
                {row.keys.map((keyData: KeyData) => (
                  <Key
                    key={keyData.id}
                    keyData={keyData}
                    isPressed={pressedKeys.has(keyData.id)}
                    onKeyPress={handleKeyPress}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-4 text-xs sm:text-sm text-gray-300 text-center max-w-2xl px-4">
          <p className="font-semibold mb-1">Features:</p>
          <div className="grid grid-cols-2 gap-1 text-left">
            <div>• German QWERTZ layout</div>
            <div>• Random colorful keys</div>
            <div>• Visual press feedback</div>
            <div>• Different key sounds</div>
          </div>
        </div>
      </div>
    </div>
  );
};