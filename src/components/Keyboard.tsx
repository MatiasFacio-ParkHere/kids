import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Key } from './Key.js';
import { KeyDisplay } from './KeyDisplay.js';
import { germanKeyboardLayout } from '../data/germanKeyboardLayout.js';
import { useKeyboardAudio } from '../hooks/useKeyboardAudio.js';
import { useTextToSpeech } from '../hooks/useTextToSpeech.js';
import type { KeyData } from '../types/keyboard.js';

interface KeyboardProps {}

export const Keyboard = ({}: KeyboardProps) => {
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [lastPressedKey, setLastPressedKey] = useState<string | null>(null);
  const [isDisplayPressed, setIsDisplayPressed] = useState(false);
  const [isSpeechEnabled, setIsSpeechEnabled] = useState(true);
  const [inputText, setInputText] = useState('');
  const maxCharacters = 15; // Set character limit to match visible area
  const charactersLeft = maxCharacters - inputText.length;
  const { playKeySound } = useKeyboardAudio();
  const { speakKey } = useTextToSpeech();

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
    
    // Only play sound when speech is disabled to avoid interference
    if (!isSpeechEnabled) {
      playKeySound(keyType, keyIdForSound);
    }
    
    if (isSpeechEnabled) {
      speakKey(keyId); // Speak the key in Spanish
    }

    // Add character to input field
    const updateInputText = (keyId: string) => {
      if (keyId === 'Backspace') {
        setInputText(prev => prev.slice(0, -1));
        return;
      }
      
      // Don't add characters if we've reached the limit
      if (inputText.length >= maxCharacters) {
        return;
      }
      
      if (keyId === 'Space') {
        setInputText(prev => prev + ' ');
        return;
      }
      
      if (keyId === 'Enter') {
        setInputText(prev => prev + '\n');
        return;
      }
      
      // Handle letter keys
      if (keyId.startsWith('Key')) {
        const letter = keyId.replace('Key', '').toUpperCase();
        setInputText(prev => prev + letter);
        return;
      }
      
      // Handle numbers
      if (keyId.startsWith('Digit')) {
        const digit = keyId.replace('Digit', '');
        setInputText(prev => prev + digit);
        return;
      }
      
      // Handle German special characters
      const specialChars: Record<string, string> = {
        'Backquote': '^',
        'Minus': 'ß',
        'Equal': '´',
        'BracketLeft': 'Ü',
        'BracketRight': '+',
        'Semicolon': 'Ö',
        'Quote': 'Ä',
        'Backslash': '#',
        'IntlBackslash': '<',
        'Comma': ',',
        'Period': '.',
        'Slash': '-',
      };
      
      if (specialChars[keyId]) {
        setInputText(prev => prev + specialChars[keyId]);
      }
    };

    updateInputText(keyId);

    // Remove the pressed state after a short delay
    setTimeout(() => {
      setPressedKeys(prev => {
        const newSet = new Set(prev);
        newSet.delete(keyId);
        return newSet;
      });
      setIsDisplayPressed(false);
    }, 300);
  }, [playKeySound, speakKey, isSpeechEnabled, inputText, maxCharacters]);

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
    <div className="h-full w-full flex p-6 overflow-hidden relative">
      {/* Back Button - Fun and Colorful */}
      <Link
        to="/"
        className="z-10 rounded-full border-4 border-white shadow-2xl transition-all duration-200 hover:scale-110"
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          width: '80px',
          height: '80px',
          backgroundColor: '#ff6b6b',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '36px'
        }}
        title="Volver al menú"
      >
        <span style={{ color: 'white' }}>🏠</span>
      </Link>
      
      {/* Speech Toggle Button - Kid-Friendly */}
      <button
        onClick={() => setIsSpeechEnabled(!isSpeechEnabled)}
        className="z-10 rounded-full border-4 border-white shadow-2xl transition-all duration-200 hover:scale-110"
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          width: '80px',
          height: '80px',
          backgroundColor: isSpeechEnabled ? '#27ae60' : '#e74c3c',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '36px'
        }}
        title={isSpeechEnabled ? 'Desactivar voz' : 'Activar voz'}
      >
        <span style={{ color: 'white' }}>
          {isSpeechEnabled ? '🔊' : '🔇'}
        </span>
      </button>
      
      {/* Left side - Key Display */}
      <div className="w-80 flex-shrink-0 mr-4">
        <KeyDisplay 
          lastPressedKey={lastPressedKey} 
          isPressed={isDisplayPressed}
        />
      </div>
      
      {/* Right side - Main content */}
      <div className="flex-1 flex flex-col items-center justify-center min-h-0">
        <div className="mb-4 text-center">
          {/* Input field with countdown - More colorful */}
          <div className="flex items-center justify-center mb-4" style={{ gap: '60px', marginBottom: '20px' }}>
            {/* Character countdown display - More fun */}
            <div 
              className={`flex items-center justify-center w-32 h-32 rounded-full transition-all duration-300 shadow-2xl ${
                charactersLeft <= 5 
                  ? charactersLeft <= 2 
                    ? 'bg-red-500 animate-bounce' 
                    : 'bg-orange-500 animate-pulse'
                  : 'bg-green-500'
              }`}
              style={{ 
                padding: '20px',
                border: `6px solid ${charactersLeft <= 5 ? charactersLeft <= 2 ? '#f87171' : '#fb923c' : '#22c55e'}`
              }}
            >
              <span className="text-white font-extrabold" style={{ fontSize: '32px' }}>
                {charactersLeft}
              </span>
            </div>
            
            {/* Input field - More colorful */}
            <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-6 border-4 border-white shadow-2xl">
              <input
                type="text"
                value={inputText}
                onChange={(e) => {
                  if (e.target.value.length <= maxCharacters) {
                    setInputText(e.target.value);
                  }
                }}
                maxLength={maxCharacters}
                className="font-extrabold text-white bg-transparent border-0 outline-none text-center caret-white"
                style={{
                  fontSize: '48px',
                  caretColor: 'white',
                  lineHeight: '1.2',
                  width: '500px',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
                }}
placeholder=""
              />
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-b from-purple-600 to-indigo-700 p-2 sm:p-4 rounded-2xl shadow-2xl border-4 border-white/30" style={{ marginTop: '10px' }}>
          <div className="space-y-1 sm:space-y-2 md:space-y-3">
            {germanKeyboardLayout.rows.map((row, rowIndex) => (
              <div 
                key={rowIndex} 
                className="flex items-center gap-1 sm:gap-2 md:gap-3 justify-center"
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
      </div>
    </div>
  );
};