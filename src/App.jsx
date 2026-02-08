import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import Navigation from './components/Navigation/Navigation';
import ParticleBackground from './components/ParticleBackground/ParticleBackground';
import Welcome from './pages/Welcome/Welcome';
import LevelMap from './pages/LevelMap/LevelMap';
import CompanyOverview from './pages/Level1/CompanyOverview';
import TechnologySolutions from './pages/Level2/TechnologySolutions';
import LearningDevelopment from './pages/Level3/LearningDevelopment';
import ComprehensiveQuiz from './pages/FinalChallenge/ComprehensiveQuiz';
import Results from './pages/Results/Results';
import './styles/globals.css';
import './styles/animations.css';
import './styles/themes.css';

function App() {
  return (
    <Router>
      <GameProvider>
        <div className="App">
          <ParticleBackground />
          <Navigation />
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/levels" element={<LevelMap />} />
            <Route path="/level/1" element={<CompanyOverview />} />
            <Route path="/level/2" element={<TechnologySolutions />} />
            <Route path="/level/3" element={<LearningDevelopment />} />
            <Route path="/level/final" element={<ComprehensiveQuiz />} />
            <Route path="/results" element={<Results />} />
          </Routes>
        </div>
      </GameProvider>
    </Router>
  );
}

export default App;
