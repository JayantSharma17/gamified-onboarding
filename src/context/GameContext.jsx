import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import scormAPI from '../utils/scormAPI';
import soundManager from '../utils/soundManager';
import localStorageManager from '../utils/localStorageManager';
import { isDebugUser } from '../config/debugConfig';

const GameContext = createContext();

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
};

const initialState = {
  currentLevel: 0,
  completedLevels: [],
  totalScore: 0,
  badges: [],
  streak: 0,
  combo: 1,
  lives: 3,
  startTime: Date.now(),
  progress: 0,
  playerName: ''
};

export const GameProvider = ({ children }) => {
  const [gameState, setGameState] = useState(initialState);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('intellismith-theme');
    return saved || 'dark';
  });

  // Apply theme to document on mount and changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('intellismith-theme', theme);
  }, [theme]);

  useEffect(() => {
    scormAPI.initialize();
    soundManager.init();

    const savedData = scormAPI.getSuspendData();
    if (savedData) {
      setGameState(prev => ({ ...prev, ...savedData }));
    } else {
      const localData = localStorageManager.loadProgress();
      if (localData) {
        setGameState(prev => ({ ...prev, ...localData }));
      }
    }

    return () => {
      scormAPI.terminate();
    };
  }, []);

  const saveProgress = useCallback((state) => {
    scormAPI.saveSuspendData(state);
    scormAPI.setScore(state.totalScore);
    scormAPI.setLocation(`level-${state.currentLevel}`);

    const progressPercent = (state.completedLevels.length / 4) * 100;
    if (progressPercent === 100) {
      scormAPI.setStatus(state.totalScore >= 420 ? 'passed' : 'completed');
    }

    localStorageManager.saveProgress(state);
  }, []);

  useEffect(() => {
    if (gameState.playerName) {
      saveProgress(gameState);
    }
  }, [gameState, saveProgress]);

  const setPlayerName = useCallback((name) => {
    setGameState(prev => ({ ...prev, playerName: name, startTime: Date.now() }));
  }, []);

  const completeLevel = useCallback((levelNumber, score, badge) => {
    setGameState(prev => {
      const newCompletedLevels = [...new Set([...prev.completedLevels, levelNumber])];
      const newBadges = badge && !prev.badges.includes(badge)
        ? [...prev.badges, badge]
        : prev.badges;

      return {
        ...prev,
        completedLevels: newCompletedLevels,
        totalScore: prev.totalScore + score,
        badges: newBadges,
        currentLevel: Math.max(prev.currentLevel, levelNumber + 1),
        progress: (newCompletedLevels.length / 4) * 100
      };
    });

    if (badge) {
      soundManager.play('badgeUnlock');
    }
    soundManager.play('levelComplete');
  }, []);

  const addScore = useCallback((points) => {
    setGameState(prev => ({
      ...prev,
      totalScore: prev.totalScore + points
    }));
    soundManager.play('success');
  }, []);

  const incrementStreak = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      streak: prev.streak + 1,
      combo: Math.min(prev.combo + 0.5, 5)
    }));
  }, []);

  const resetStreak = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      streak: 0,
      combo: 1
    }));
    soundManager.play('wrong');
  }, []);

  const loseLife = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      lives: Math.max(prev.lives - 1, 0)
    }));
    soundManager.play('wrong');
  }, []);

  const resetLives = useCallback(() => {
    setGameState(prev => ({ ...prev, lives: 3 }));
  }, []);

  const unlockBadge = useCallback((badge) => {
    setGameState(prev => {
      if (!prev.badges.includes(badge)) {
        soundManager.play('badgeUnlock');
        return { ...prev, badges: [...prev.badges, badge] };
      }
      return prev;
    });
  }, []);

  const toggleSound = useCallback(() => {
    const newState = !soundEnabled;
    setSoundEnabled(newState);
    soundManager.toggleMute();
    return newState;
  }, [soundEnabled]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);

  const resetGame = useCallback(() => {
    setGameState({ ...initialState, startTime: Date.now() });
    localStorageManager.clearProgress();
  }, []);

  const isDebugMode = useCallback(() => {
    return isDebugUser(gameState.playerName);
  }, [gameState.playerName]);

  const value = {
    gameState,
    soundEnabled,
    theme,
    setPlayerName,
    completeLevel,
    addScore,
    incrementStreak,
    resetStreak,
    loseLife,
    resetLives,
    unlockBadge,
    toggleSound,
    toggleTheme,
    resetGame,
    isDebugMode
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
};

export default GameContext;
