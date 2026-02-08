import React from 'react';
import { LuSun, LuMoon } from 'react-icons/lu';
import styles from './ThemeToggle.module.css';
import { useGame } from '../../context/GameContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useGame();
  const isLight = theme === 'light';

  return (
    <button
      className={`${styles.toggle} ${isLight ? styles.light : ''}`}
      onClick={toggleTheme}
      title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      {isLight ? <LuMoon size={18} /> : <LuSun size={18} />}
    </button>
  );
};

export default ThemeToggle;
