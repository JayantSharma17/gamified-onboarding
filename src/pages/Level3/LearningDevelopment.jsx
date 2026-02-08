import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LuGamepad2, LuSmartphone, LuChartBar, LuArrowRight } from 'react-icons/lu';
import styles from './LearningDevelopment.module.css';
import { learningOverview } from '../../data/learningData';
import QuizBattle from './QuizBattle';

const LearningDevelopment = () => {
  const [showQuiz, setShowQuiz] = useState(false);

  if (showQuiz) {
    return <QuizBattle />;
  }

  return (
    <div className={styles.container}>
      <motion.div
        className={styles.hero}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className={styles.heroTitle}>Level 3: {learningOverview.title}</h1>
        <p className={styles.heroSubtitle}>{learningOverview.subtitle}</p>
      </motion.div>

      <motion.p
        className={styles.description}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {learningOverview.description}
      </motion.p>

      <div className={styles.topicsGrid}>
        {learningOverview.keyTopics.map((topic, index) => (
          <motion.div
            key={index}
            className={styles.topicCard}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + index * 0.1 }}
          >
            <div className={styles.topicNumber}>{index + 1}</div>
            <span className={styles.topicText}>{topic}</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        className={styles.infoCards}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div className={styles.infoCard}>
          <div className={styles.infoIcon}><LuGamepad2 size={28} /></div>
          <h3>Gamification</h3>
          <p>Using game elements like points, badges, and leaderboards to increase engagement and motivation in learning.</p>
        </div>
        <div className={styles.infoCard}>
          <div className={styles.infoIcon}><LuSmartphone size={28} /></div>
          <h3>Microlearning</h3>
          <p>Delivering content in small, focused chunks of 5-7 minutes for optimal retention and flexibility.</p>
        </div>
        <div className={styles.infoCard}>
          <div className={styles.infoIcon}><LuChartBar size={28} /></div>
          <h3>Analytics</h3>
          <p>Tracking and measuring learning outcomes to continuously improve training effectiveness.</p>
        </div>
      </motion.div>

      <motion.div
        className={styles.ctaSection}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        <p className={styles.ctaText}>
          Ready for the quiz battle? Test your L&D knowledge!
        </p>
        <button className={styles.startButton} onClick={() => setShowQuiz(true)}>
          <span>Start Quiz Battle</span>
          <span className={styles.arrow}><LuArrowRight size={18} /></span>
        </button>
      </motion.div>
    </div>
  );
};

export default LearningDevelopment;
