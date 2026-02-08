import React from 'react';
import { LuZap } from 'react-icons/lu';
import styles from './DebugBypassButton.module.css';
import { useGame } from '../../context/GameContext';

const DebugBypassButton = ({ onBypass, levelNumber }) => {
  const { isDebugMode } = useGame();

  if (!isDebugMode()) return null;

  return (
    <button
      className={styles.bypassButton}
      onClick={onBypass}
      title={`Debug: Skip Level ${levelNumber} with max score`}
    >
      <LuZap size={16} />
      Debug: Bypass Level
    </button>
  );
};

export default DebugBypassButton;
