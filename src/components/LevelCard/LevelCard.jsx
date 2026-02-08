import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LuCheck, LuLock, LuStar } from 'react-icons/lu';
import styles from './LevelCard.module.css';
import { Icon } from '../../utils/iconMap';
import soundManager from '../../utils/soundManager';

const LevelCard = ({ level, title, description, icon, path, locked, completed, current }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (!locked) {
      soundManager.play('click');
      navigate(path);
    }
  };

  return (
    <div
      className={`${styles.card} ${locked ? styles.locked : ''} ${completed ? styles.completed : ''} ${current ? styles.current : ''}`}
      onClick={handleClick}
      role="button"
      tabIndex={locked ? -1 : 0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
    >
      <div className={styles.levelNumber}>
        {completed ? <LuCheck size={18} /> : level}
      </div>
      <div className={styles.icon}><Icon name={icon} size={36} /></div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      {locked && <div className={styles.lockOverlay}><LuLock size={48} /></div>}
      {current && <div className={styles.currentIndicator}>Current</div>}
      {completed && <div className={styles.completedBadge}><LuStar size={24} /></div>}
    </div>
  );
};

export default LevelCard;
