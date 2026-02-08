import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LuArrowRight } from 'react-icons/lu';
import styles from './TechnologySolutions.module.css';
import { techCards, technologyOverview } from '../../data/technologyData';
import { Icon } from '../../utils/iconMap';
import MatchingGame from './MatchingGame';

const TechnologySolutions = () => {
  const [showGame, setShowGame] = useState(false);

  if (showGame) {
    return <MatchingGame />;
  }

  return (
    <div className={styles.container}>
      <motion.div
        className={styles.hero}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className={styles.heroTitle}>Level 2: {technologyOverview.title}</h1>
        <p className={styles.heroSubtitle}>{technologyOverview.subtitle}</p>
      </motion.div>

      <motion.p
        className={styles.description}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {technologyOverview.description}
      </motion.p>

      <div className={styles.techGrid}>
        {techCards.map((card, index) => (
          <motion.div
            key={card.id}
            className={styles.techCard}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            style={{ '--card-color': card.color }}
          >
            <div className={styles.cardIcon} style={{ background: `linear-gradient(135deg, ${card.color}, ${card.color}99)` }}>
              <Icon name={card.icon} size={28} color="white" />
            </div>
            <h3 className={styles.cardTitle}>{card.technology}</h3>
            <p className={styles.cardDescription}>{card.description}</p>
            <p className={styles.cardUseCase}>{card.useCase}</p>
          </motion.div>
        ))}
      </div>

      <div className={styles.keyPoints}>
        <h3 className={styles.keyPointsTitle}>Key Capabilities</h3>
        <ul className={styles.keyPointsList}>
          {technologyOverview.keyPoints.map((point, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
            >
              {point}
            </motion.li>
          ))}
        </ul>
      </div>

      <motion.div
        className={styles.ctaSection}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        <p className={styles.ctaText}>
          Time to test your knowledge! Match each technology with its use case.
        </p>
        <button className={styles.startButton} onClick={() => setShowGame(true)}>
          <span>Start Matching Game</span>
          <span className={styles.arrow}><LuArrowRight size={18} /></span>
        </button>
      </motion.div>
    </div>
  );
};

export default TechnologySolutions;
