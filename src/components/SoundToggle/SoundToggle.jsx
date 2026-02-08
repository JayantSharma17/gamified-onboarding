import React from 'react';
import { FiVolume2, FiVolumeX } from 'react-icons/fi';
import styles from './SoundToggle.module.css';
import { useGame } from '../../context/GameContext';

const SoundToggle = () => {
  const { soundEnabled, toggleSound } = useGame();

  return (
    <button
      className={`${styles.toggle} ${!soundEnabled ? styles.muted : ''}`}
      onClick={toggleSound}
      title={soundEnabled ? 'Mute sounds' : 'Unmute sounds'}
      aria-label={soundEnabled ? 'Mute sounds' : 'Unmute sounds'}
    >
      {soundEnabled ? <FiVolume2 /> : <FiVolumeX />}
    </button>
  );
};

export default SoundToggle;
