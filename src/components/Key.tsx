import { memo, useMemo } from 'react';
import type { KeyData } from '../types/keyboard.js';

interface KeyProps {
  keyData: KeyData;
  isPressed: boolean;
  onKeyPress: (keyId: string, keyType: 'normal' | 'space' | 'modifier', keyIdForSound: string) => void;
}

export const Key = memo<KeyProps>(({ keyData, isPressed, onKeyPress }) => {
  // Generate a consistent random color for each key based on its ID
  const keyColorInfo = useMemo(() => {
    const colorOptions = [
      { bg: '#ef4444', hover: '#dc2626' }, // red
      { bg: '#3b82f6', hover: '#2563eb' }, // blue
      { bg: '#10b981', hover: '#059669' }, // emerald
      { bg: '#f59e0b', hover: '#d97706' }, // amber
      { bg: '#8b5cf6', hover: '#7c3aed' }, // violet
      { bg: '#ec4899', hover: '#db2777' }, // pink
      { bg: '#6366f1', hover: '#4f46e5' }, // indigo
      { bg: '#06b6d4', hover: '#0891b2' }, // cyan
      { bg: '#f97316', hover: '#ea580c' }, // orange
      { bg: '#84cc16', hover: '#65a30d' }, // lime
      { bg: '#f472b6', hover: '#ec4899' }, // fuchsia
      { bg: '#22d3ee', hover: '#06b6d4' }, // sky
      { bg: '#a855f7', hover: '#9333ea' }, // purple
      { bg: '#ef4444', hover: '#dc2626' }, // rose
      { bg: '#14b8a6', hover: '#0d9488' }, // teal
      { bg: '#64748b', hover: '#475569' }, // slate
    ];
    
    // Create a simple hash from the key ID
    let hash = 0;
    for (let i = 0; i < keyData.id.length; i++) {
      const char = keyData.id.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    
    return colorOptions[Math.abs(hash) % colorOptions.length];
  }, [keyData.id]);

  const getKeyType = (keyId: string): 'normal' | 'space' | 'modifier' => {
    if (keyId === 'Space') return 'space';
    if (['ShiftLeft', 'ShiftRight', 'ControlLeft', 'AltLeft', 'MetaLeft', 'MetaRight', 'AltRight', 'CapsLock', 'Tab', 'Backspace', 'Enter'].includes(keyId)) {
      return 'modifier';
    }
    return 'normal';
  };

  const getKeyStyles = () => {
    const baseStyles = 'relative inline-flex items-center justify-center rounded-lg font-bold transition-all duration-100 select-none cursor-pointer shadow-lg border-2';
    
    // Much larger responsive width calculation
    const widthClass = keyData.width === 1 ? 'w-16 sm:w-20 md:w-24 lg:w-28 xl:w-32' 
      : keyData.width === 1.25 ? 'w-20 sm:w-24 md:w-28 lg:w-32 xl:w-40' 
      : keyData.width === 1.5 ? 'w-24 sm:w-28 md:w-32 lg:w-40 xl:w-44'
      : keyData.width === 1.75 ? 'w-28 sm:w-32 md:w-40 lg:w-44 xl:w-52'
      : keyData.width === 2 ? 'w-32 sm:w-40 md:w-44 lg:w-52 xl:w-60'
      : keyData.width === 2.75 ? 'w-44 sm:w-52 md:w-60 lg:w-72 xl:w-80'
      : keyData.width === 6.25 ? 'w-[20rem] sm:w-[24rem] md:w-[28rem] lg:w-[32rem] xl:w-[40rem]'
      : 'w-16 sm:w-20 md:w-24 lg:w-28 xl:w-32';

    const heightClass = keyData.id.startsWith('F') ? 'h-16 sm:h-18 md:h-20 lg:h-24' : 'h-20 sm:h-24 md:h-28 lg:h-32 xl:h-36';
    
    // Color scheme with highlighting - no color class, will use inline styles
    const colorStyles = isPressed 
      ? 'border-yellow-400 text-black shadow-inner transform scale-95 ring-4 ring-yellow-300'
      : 'border-gray-700 text-white hover:brightness-110 shadow-xl';

    return `${baseStyles} ${widthClass} ${heightClass} ${colorStyles}`;
  };

  const getInlineStyles = () => {
    if (isPressed) {
      return {
        backgroundColor: '#ffffff',
        color: '#000000'
      };
    }
    return {
      backgroundColor: keyColorInfo.bg,
      color: '#ffffff'
    };
  };

  const handleClick = () => {
    onKeyPress(keyData.id, getKeyType(keyData.id), keyData.id);
  };

  const getDisplayText = () => {
    if (keyData.displayLabel === '') return '';
    if (keyData.displayLabel.length === 1) {
      return keyData.displayLabel.toUpperCase();
    }
    return keyData.displayLabel;
  };

  const getSecondaryLabel = () => {
    if (keyData.altLabel) {
      return (
        <span 
          className={`absolute top-2 left-2 font-semibold ${
            isPressed ? 'text-gray-600' : 'text-gray-200'
          }`}
          style={{ fontSize: '24px' }}
        >
          {keyData.altLabel}
        </span>
      );
    }
    return null;
  };

  const getFontSize = () => {
    // Use pixel values for consistent sizing across all devices
    if (keyData.displayLabel.length > 3) return { fontSize: '32px' };
    if (keyData.displayLabel.length > 1) return { fontSize: '48px' };
    return { fontSize: '64px' }; // Much larger for single characters
  };

  return (
    <button
      className={getKeyStyles()}
      style={getInlineStyles()}
      onClick={handleClick}
      onMouseDown={(e) => e.preventDefault()}
      data-key={keyData.keyCode}
    >
      {getSecondaryLabel()}
      <span className="font-bold" style={getFontSize()}>
        {getDisplayText()}
      </span>
    </button>
  );
});