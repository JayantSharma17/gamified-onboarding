import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LuArrowRight } from 'react-icons/lu';
import styles from './CompanyOverview.module.css';
import { companyInfo } from '../../data/companyData';
import { Icon } from '../../utils/iconMap';
import TimelinePuzzle from './TimelinePuzzle';

const CompanyOverview = () => {
  const [showPuzzle, setShowPuzzle] = useState(false);

  if (showPuzzle) {
    return <TimelinePuzzle />;
  }

  return (
    <div className={styles.container}>
      <motion.div
        className={styles.hero}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className={styles.heroTitle}>
          Level 1: {companyInfo.name}
        </h1>
        <p className={styles.heroSubtitle}>{companyInfo.tagline}</p>
      </motion.div>

      <motion.div
        className={styles.missionCard}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className={styles.sectionTitle}>Our Mission</h2>
        <p className={styles.missionText}>{companyInfo.mission}</p>
      </motion.div>

      <div className={styles.statsGrid}>
        {companyInfo.stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className={styles.statCard}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + index * 0.1 }}
          >
            <div className={styles.statValue}>{stat.value}</div>
            <div className={styles.statLabel}>{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className={styles.valuesGrid}>
        {companyInfo.values.map((value, index) => (
          <motion.div
            key={value.title}
            className={styles.valueCard}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
          >
            <span className={styles.valueIcon}><Icon name={value.icon} size={28} /></span>
            <h3 className={styles.valueTitle}>{value.title}</h3>
            <p className={styles.valueDescription}>{value.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className={styles.ctaSection}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        <p className={styles.ctaText}>
          Ready to test your knowledge? Complete the Timeline Puzzle to earn your first badge!
        </p>
        <button
          className={styles.startButton}
          onClick={() => setShowPuzzle(true)}
        >
          <span>Start Timeline Puzzle</span>
          <span className={styles.arrow}><LuArrowRight size={18} /></span>
        </button>
      </motion.div>
    </div>
  );
};

export default CompanyOverview;
