import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MainMenu } from './components/MainMenu.js';
import { Keyboard } from './components/Keyboard.js';
import { Dictation } from './components/Dictation.js';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<MainMenu />} />
          <Route path="/keyboard" element={<Keyboard />} />
          <Route path="/dictation" element={<Dictation />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App
