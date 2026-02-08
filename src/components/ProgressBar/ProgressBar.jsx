import React from 'react';
import styles from './ProgressBar.module.css';

const ProgressBar = ({ progress, currentLevel, totalLevels, label }) => {
  return (
    <div className={styles.progressContainer}>
      <div className={styles.progressInfo}>
        <span className={styles.progressText}>
          {label || `Level ${currentLevel} of ${totalLevels}`}
        </span>
        <span className={styles.progressPercent}>{Math.round(progress)}%</span>
      </div>
      <div className={styles.progressBarTrack}>
        <div
          className={styles.progressBarFill}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
