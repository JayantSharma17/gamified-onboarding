import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiHome, FiMap, FiArrowLeft, FiTrash2 } from 'react-icons/fi';
import styles from './Navigation.module.css';
import { useGame } from '../../context/GameContext';
import SoundToggle from '../SoundToggle/SoundToggle';
import ThemeToggle from '../ThemeToggle/ThemeToggle';

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { gameState } = useGame();

  const isWelcome = location.pathname === '/';

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all data? This will reset your progress and cannot be undone.')) {
      localStorage.clear();
      window.location.href = '/';
    }
  };

  if (isWelcome) return null;

  return (
    <nav className={styles.nav}>
      <div className={styles.leftSection}>
        <button className={styles.navButton} onClick={() => navigate(-1)} title="Go Back">
          <FiArrowLeft />
        </button>
        <button className={styles.navButton} onClick={() => navigate('/levels')} title="Level Map">
          <FiMap />
        </button>
        <button className={styles.navButton} onClick={() => navigate('/')} title="Home">
          <FiHome />
        </button>
      </div>

      <div className={styles.centerSection}>
        <span className={styles.logo}>Intellismith</span>
      </div>

      <div className={styles.rightSection}>
        <div className={styles.scoreChip}>
          <span className={styles.scoreLabel}>Score</span>
          <span className={styles.scoreValue}>{gameState.totalScore}</span>
        </div>
        <button
          className={styles.clearButton}
          onClick={handleClearData}
          title="Clear All Data"
        >
          <FiTrash2 />
        </button>
        <ThemeToggle />
        <SoundToggle />
      </div>
    </nav>
  );
};

export default Navigation;
