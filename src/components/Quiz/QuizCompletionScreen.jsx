import React from 'react';
import { motion } from 'framer-motion';
import { LuBrain, LuCrown } from 'react-icons/lu';
import styles from './QuizCompletionScreen.module.css';

const QuizCompletionScreen = ({
  score,
  correctCount,
  totalQuestions,
  badgeName,
  badgeIcon,
  onContinue,
  continueText = 'Continue to Level Map',
  showSecondaryButton = false,
  onSecondaryAction,
  secondaryText = 'View Results',
  timeUsed
}) => {
  const accuracy = Math.round((correctCount / totalQuestions) * 100);
  const BadgeIcon = badgeIcon || (badgeName?.includes('Expert') ? LuCrown : LuBrain);

  return (
    <motion.div
      className={styles.completionOverlay}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200 }}
    >
      <div className={styles.completionCard}>
        <div className={styles.completionIcon}>
          <BadgeIcon size={48} />
        </div>

        <h2 className={styles.completionTitle}>Quiz Complete!</h2>

        <motion.div
          className={styles.scoreReveal}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 150, delay: 0.2 }}
        >
          {score}
        </motion.div>
        <p className={styles.scoreLabel}>Total Points</p>

        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <span className={styles.statValue}>
              {correctCount}/{totalQuestions}
            </span>
            <span className={styles.statLabel}>Correct</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>{accuracy}%</span>
            <span className={styles.statLabel}>Accuracy</span>
          </div>
          {timeUsed && (
            <div className={styles.statItem}>
              <span className={styles.statValue}>{timeUsed}</span>
              <span className={styles.statLabel}>Time</span>
            </div>
          )}
        </div>

        {badgeName && (
          <motion.div
            className={styles.badgeEarned}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
          >
            <BadgeIcon size={18} /> Badge Earned: {badgeName}
          </motion.div>
        )}

        <div className={styles.actionButtons}>
          {showSecondaryButton && (
            <button
              className={styles.secondaryButton}
              onClick={onSecondaryAction}
            >
              {secondaryText}
            </button>
          )}
          <button
            className={styles.continueButton}
            onClick={onContinue}
          >
            {continueText}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default QuizCompletionScreen;
