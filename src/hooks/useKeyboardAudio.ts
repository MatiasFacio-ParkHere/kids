import { useCallback, useRef } from 'react';

export const useKeyboardAudio = () => {
  const audioContextRef = useRef<AudioContext | null>(null);

  const playKeySound = useCallback((keyType: 'normal' | 'space' | 'modifier' = 'normal', keyId: string) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }

    const context = audioContextRef.current;
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();
    const filterNode = context.createBiquadFilter();

    oscillator.connect(filterNode);
    filterNode.connect(gainNode);
    gainNode.connect(context.destination);

    // Generate consistent random values based on keyId
    let hash = 0;
    for (let i = 0; i < keyId.length; i++) {
      const char = keyId.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    
    const random1 = Math.abs(hash) / 2147483647; // Normalize to 0-1
    const random2 = Math.abs(hash * 7) / 2147483647;
    const random3 = Math.abs(hash * 13) / 2147483647;

    // Different sound characteristics
    const waveTypes: OscillatorType[] = ['sine', 'square', 'sawtooth', 'triangle'];
    const selectedWaveType = waveTypes[Math.floor(random1 * waveTypes.length)];
    
    let baseFrequency: number;
    let duration: number;
    let volume: number;

    // Different sounds for different key types with random variations
    switch (keyType) {
      case 'space':
        baseFrequency = 150 + (random1 * 100); // 150-250 Hz
        duration = 0.15 + (random2 * 0.1); // 0.15-0.25s
        volume = 0.08 + (random3 * 0.04); // 0.08-0.12
        break;
      case 'modifier':
        baseFrequency = 300 + (random1 * 150); // 300-450 Hz
        duration = 0.12 + (random2 * 0.08); // 0.12-0.2s
        volume = 0.06 + (random3 * 0.04); // 0.06-0.1
        break;
      default:
        baseFrequency = 400 + (random1 * 400); // 400-800 Hz
        duration = 0.08 + (random2 * 0.07); // 0.08-0.15s
        volume = 0.08 + (random3 * 0.05); // 0.08-0.13
    }

    // Add some pitch variation during the note
    const pitchVariation = random2 * 50; // Up to 50 Hz variation
    
    oscillator.type = selectedWaveType;
    oscillator.frequency.setValueAtTime(baseFrequency, context.currentTime);
    oscillator.frequency.linearRampToValueAtTime(baseFrequency + pitchVariation, context.currentTime + duration / 2);
    oscillator.frequency.linearRampToValueAtTime(baseFrequency, context.currentTime + duration);

    // Filter settings for more interesting sounds
    filterNode.type = 'lowpass';
    filterNode.frequency.setValueAtTime(2000 + (random3 * 3000), context.currentTime); // 2000-5000 Hz cutoff
    filterNode.Q.setValueAtTime(1 + (random1 * 8), context.currentTime); // Q factor 1-9

    // Volume envelope
    gainNode.gain.setValueAtTime(0, context.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, context.currentTime + 0.01); // Quick attack
    gainNode.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);

    oscillator.start(context.currentTime);
    oscillator.stop(context.currentTime + duration);
  }, []);

  return { playKeySound };
};
