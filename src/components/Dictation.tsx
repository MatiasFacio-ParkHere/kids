declare global {
  interface Window {
    webkitSpeechRecognition: new () => SpeechRecognition;
    SpeechRecognition: new () => SpeechRecognition;
  }

  interface SpeechRecognition extends EventTarget {
    continuous: boolean;
    interimResults: boolean;
    lang: string;
    onresult: (event: SpeechRecognitionEvent) => void;
    onerror: (event: SpeechRecognitionErrorEvent) => void;
    onend: () => void;
    start(): void;
    stop(): void;
    abort(): void;
  }

  interface SpeechRecognitionEvent extends Event {
    readonly resultIndex: number;
    readonly results: SpeechRecognitionResultList;
  }

  interface SpeechRecognitionResultList {
    [index: number]: SpeechRecognitionResult;
    readonly length: number;
    item(index: number): SpeechRecognitionResult;
  }

  interface SpeechRecognitionResult {
    [index: number]: SpeechRecognitionAlternative;
    readonly isFinal: boolean;
    readonly length: number;
    item(index: number): SpeechRecognitionAlternative;
  }

  interface SpeechRecognitionAlternative {
    readonly confidence: number;
    readonly transcript: string;
  }

  interface SpeechRecognitionErrorEvent extends Event {
    readonly error: SpeechRecognitionErrorCode;
    readonly message: string;
  }

  type SpeechRecognitionErrorCode =
    | 'no-speech'
    | 'aborted'
    | 'audio-capture'
    | 'network'
    | 'not-allowed'
    | 'service-not-allowed'
    | 'bad-grammar'
    | 'language-not-supported';
}

import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface DictationProps {}

export const Dictation = ({}: DictationProps) => {
  const [isListening, setIsListening] = useState(false);
  const [transcriptText, setTranscriptText] = useState('');
  const [isUppercase, setIsUppercase] = useState(true);
  const [isSupported, setIsSupported] = useState(true);
  const recognitionRef = useRef<any>(null);
  const isMouseDownRef = useRef(false);

  useEffect(() => {
    // Check if speech recognition is supported
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setIsSupported(false);
      return;
    }

    // Create speech recognition instance
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'es-ES'; // Spanish language
    
    recognition.onresult = (event: any) => {
      let finalTranscript = '';
      let interimTranscript = '';
      
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript + ' ';
        } else {
          interimTranscript += transcript;
        }
      }
      
      setTranscriptText(prev => {
        const withoutInterim = prev.replace(/\[.*?\]$/g, ''); // Remove previous interim text
        return withoutInterim + finalTranscript + (interimTranscript ? `[${interimTranscript}]` : '');
      });
    };
    
    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'not-allowed') {
        alert('Por favor, permite el acceso al micrófono para usar esta función.');
      }
    };
    
    recognition.onend = () => {
      setIsListening(false);
    };
    
    recognitionRef.current = recognition;
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const startListening = () => {
    if (!isSupported || !recognitionRef.current) return;
    
    try {
      recognitionRef.current.start();
      setIsListening(true);
    } catch (error) {
      console.error('Error starting recognition:', error);
    }
  };
  
  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const handleMouseDown = () => {
    isMouseDownRef.current = true;
    startListening();
  };

  const handleMouseUp = () => {
    isMouseDownRef.current = false;
    stopListening();
  };

  const clearText = () => {
    setTranscriptText('');
  };

  const toggleCase = () => {
    setIsUppercase(!isUppercase);
    if (transcriptText) {
      setTranscriptText(isUppercase ? transcriptText.toLowerCase() : transcriptText.toUpperCase());
    }
  };

  const getDisplayText = () => {
    if (!transcriptText) return null;
    return isUppercase ? transcriptText.toUpperCase() : transcriptText.toLowerCase();
  };

  if (!isSupported) {
    return (
      <div className="h-full w-full bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 flex flex-col items-center justify-center p-6 overflow-hidden">
        <Link
          to="/"
          className="z-10 px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-lg border-2 border-gray-500 transition-all duration-200 shadow-lg"
          style={{
            position: 'absolute',
            top: '24px',
            left: '24px'
          }}
        >
          ← Volver
        </Link>
        
        <div className="text-center">
          <div className="text-8xl mb-8">❌</div>
          <h1 className="text-4xl font-bold text-white mb-6">Lo sentimos</h1>
          <p className="text-gray-200 text-xl">
            Tu navegador no soporta reconocimiento de voz.
            <br />Prueba con Chrome, Edge o Safari.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-4 overflow-hidden">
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
      >
        <span style={{ color: 'white' }}>🏠</span>
      </Link>

      <div className="text-center w-full flex flex-col items-center justify-center h-full">
        {/* Text Display Area - Bigger and More Colorful */}
        <div 
          className="bg-white rounded-3xl shadow-2xl mb-8 border-8 border-yellow-400"
          style={{
            width: '90%',
            maxWidth: '800px',
            minHeight: '200px',
            padding: '32px'
          }}
        >
          <div 
            className="text-center"
            style={{ 
              fontSize: '48px', 
              lineHeight: '1.2',
              color: '#2d3748',
              fontWeight: 'bold'
            }}
          >
            {getDisplayText() || (
              <div style={{ color: '#a0a0a0', fontSize: '36px' }}>
                <div style={{ fontSize: '64px', marginBottom: '20px' }}>🎤</div>
                <div>¡Habla aquí!</div>
              </div>
            )}
          </div>
        </div>
        
        {/* Buttons Container */}
        <div className="flex items-center justify-center gap-6" style={{ paddingBottom: '40px' }}>
          {/* Case Toggle Button */}
          <button
            onClick={toggleCase}
            className="rounded-full border-6 border-white shadow-2xl transition-all duration-200 hover:scale-110"
            style={{
              width: '100px',
              height: '100px',
              fontSize: '24px',
              backgroundColor: isUppercase ? '#27ae60' : '#3498db',
              fontWeight: 'bold'
            }}
            title={isUppercase ? 'Cambiar a minúsculas' : 'Cambiar a mayúsculas'}
          >
            <span style={{ color: 'white' }}>
              {isUppercase ? 'Aa' : 'AA'}
            </span>
          </button>
          
          {/* Microphone Button - Perfect Size */}
          <button
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleMouseDown}
            onTouchEnd={handleMouseUp}
            className={`rounded-full border-8 border-white shadow-2xl transition-all duration-300 transform hover:scale-110 ${
              isListening 
                ? 'animate-bounce' 
                : ''
            }`}
            style={{
              width: '180px',
              height: '180px',
              fontSize: '60px',
              backgroundColor: isListening ? '#ff4757' : '#5352ed',
              boxShadow: isListening 
                ? '0 0 50px rgba(255, 71, 87, 0.5)' 
                : '0 0 30px rgba(83, 82, 237, 0.3)'
            }}
          >
            <div className="text-white">
              {isListening ? '🔴' : '🎤'}
            </div>
          </button>
          
          {/* Clear Button - Fun Trash Icon */}
          <button
            onClick={clearText}
            className="rounded-full border-6 border-white shadow-2xl transition-all duration-200 hover:scale-110"
            style={{
              width: '100px',
              height: '100px',
              fontSize: '50px',
              backgroundColor: '#ff9f43'
            }}
          >
            <span style={{ color: 'white' }}>🗑️</span>
          </button>
        </div>
        
        {/* Visual Feedback - Only when listening */}
        {isListening && (
          <div className="mt-8 flex items-center justify-center">
            <div className="flex space-x-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-6 h-6 bg-red-500 rounded-full animate-ping"
                  style={{
                    animationDelay: `${i * 0.2}s`,
                    animationDuration: '1s'
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
