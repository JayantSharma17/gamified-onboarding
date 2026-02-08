import React, { useMemo } from 'react';
import styles from './ParticleBackground.module.css';

const STAR_COUNT = 30;

const ParticleBackground = () => {
  const stars = useMemo(() =>
    Array.from({ length: STAR_COUNT }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: `${3 + Math.random() * 4}s`,
      delay: `${Math.random() * 5}s`,
    })),
  []);

  return (
    <div className={styles.bgContainer}>
      <div className={styles.gradientMesh} />
      <div className={styles.aurora} />
      <div className={`${styles.orb} ${styles.orb1}`} />
      <div className={`${styles.orb} ${styles.orb2}`} />
      <div className={`${styles.orb} ${styles.orb3}`} />
      <div className={`${styles.orb} ${styles.orb4}`} />
      <div className={`${styles.orb} ${styles.orb5}`} />
      <div className={styles.gridOverlay} />
      <div className={styles.stars}>
        {stars.map(star => (
          <div
            key={star.id}
            className={styles.star}
            style={{
              left: star.left,
              top: star.top,
              '--twinkle-duration': star.duration,
              '--twinkle-delay': star.delay,
            }}
          />
        ))}
      </div>
      <div className={styles.topGlow} />
    </div>
  );
};

export default ParticleBackground;
