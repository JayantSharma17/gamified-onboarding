import React, { useState, useEffect } from 'react';
import { LuFlame, LuZap } from 'react-icons/lu';
import styles from './ScoreBoard.module.css';

const ScoreBoard = ({ score, streak, combo }) => {
  const [displayScore, setDisplayScore] = useState(0);
  const [isIncreasing, setIsIncreasing] = useState(false);

  useEffect(() => {
    if (score > displayScore) {
      setIsIncreasing(true);
      const diff = score - displayScore;
      const increment = Math.max(1, Math.ceil(diff / 15));
      const timer = setInterval(() => {
        setDisplayScore(prev => {
          if (prev >= score) {
            clearInterval(timer);
            setIsIncreasing(false);
            return score;
          }
          return Math.min(prev + increment, score);
        });
      }, 40);
      return () => clearInterval(timer);
    }
    setDisplayScore(score);
  }, [score]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={styles.scoreBoard}>
      <div className={`${styles.scoreDisplay} ${isIncreasing ? styles.increasing : ''}`}>
        <div className={styles.scoreLabel}>Score</div>
        <div className={styles.scoreValue}>{displayScore}</div>
      </div>

      {streak > 1 && (
        <div className={styles.streakBadge}>
          <LuFlame size={16} /> {streak} Streak!
        </div>
      )}

      {combo > 1 && (
        <div className={styles.comboBadge}>
          <LuZap size={16} /> x{combo} Combo
        </div>
      )}
    </div>
  );
};

export default ScoreBoard;
