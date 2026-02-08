import React from 'react';
import styles from './Badge.module.css';
import { Icon } from '../../utils/iconMap';

const Badge = ({ name, description, icon, unlocked, rarity }) => {
  return (
    <div className={`${styles.badgeCard} ${unlocked ? styles.unlocked : styles.locked}`}>
      <div className={styles.badgeIcon}>
        {unlocked ? <Icon name={icon} size={28} /> : <Icon name="lock" size={28} />}
      </div>
      <div className={styles.badgeInfo}>
        <h3 className={styles.badgeName}>{name}</h3>
        <p className={styles.badgeDescription}>{description}</p>
        {unlocked && rarity && (
          <div className={`${styles.rarityBadge} ${styles[rarity]}`}>
            {rarity}
          </div>
        )}
      </div>
      {unlocked && <div className={styles.badgeGlow}></div>}
    </div>
  );
};

export default Badge;
