import React from 'react';
import styles from './LoadingScreen.module.css';

const LoadingScreen = ({ message = 'Loading...' }) => {
  return (
    <div className={styles.loadingContainer}>
      <div className={styles.spinner}>
        <div className={styles.ring}></div>
        <div className={styles.ring}></div>
        <div className={styles.ring}></div>
      </div>
      <p className={styles.message}>{message}</p>
    </div>
  );
};

export default LoadingScreen;
