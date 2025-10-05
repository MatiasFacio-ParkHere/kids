import { Link } from 'react-router-dom';

interface MainMenuProps {}

export const MainMenu = ({}: MainMenuProps) => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-8 overflow-hidden">
      <div className="text-center mb-12">
        <div className="text-6xl mb-4">🌈</div>
        <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
          Centro de Juegos
        </h1>
        <p className="text-white text-xl">
          Elige tu juego favorito
        </p>
      </div>

      <div className="flex flex-col items-center" style={{ gap: '40px' }}>
        {/* Keyboard Playground Button */}
        <Link
          to="/keyboard"
          style={{ textDecoration: 'none' }}
          className="transform transition-all duration-200 hover:scale-105 block"
        >
          <div 
            className="rounded-xl shadow-lg transition-all duration-200 border-4 text-center flex flex-col items-center justify-center"
            style={{
              width: '200px',
              height: '140px',
              backgroundColor: '#10b981',
              borderColor: '#047857',
              color: 'white'
            }}
          >
            <div style={{ fontSize: '50px', marginBottom: '8px' }}>⌨️</div>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', textTransform: 'uppercase', margin: 0 }}>TECLADO</h2>
          </div>
        </Link>

        {/* Dictation Button */}
        <Link
          to="/dictation"
          style={{ textDecoration: 'none' }}
          className="transform transition-all duration-200 hover:scale-105 block"
        >
          <div 
            className="rounded-xl shadow-lg transition-all duration-200 border-4 text-center flex flex-col items-center justify-center"
            style={{
              width: '200px',
              height: '140px',
              backgroundColor: '#8b5cf6',
              borderColor: '#7c3aed',
              color: 'white'
            }}
          >
            <div style={{ fontSize: '50px', marginBottom: '8px' }}>🎤</div>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', textTransform: 'uppercase', margin: 0 }}>DICTADO</h2>
          </div>
        </Link>
      </div>

      <div className="mt-8 text-center">
        <p className="text-white text-lg opacity-80">
          ¡Haz clic en cualquier juego para empezar! 🌟
        </p>
      </div>
    </div>
  );
};