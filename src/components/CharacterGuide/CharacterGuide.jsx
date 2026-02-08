import React, { useState, useEffect } from 'react';
import { LuBot } from 'react-icons/lu';
import styles from './CharacterGuide.module.css';

const CharacterGuide = ({ message, show }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      const timer = setTimeout(() => setIsVisible(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [show, message]);

  if (!isVisible) return null;

  return (
    <div className={styles.guideContainer}>
      <div className={styles.speechBubble}>
        <p className={styles.message}>{message}</p>
      </div>
      <div className={styles.characterAvatar}>
        <LuBot size={24} />
      </div>
    </div>
  );
};

export default CharacterGuide;
