import React from 'react';
import styles from './QuizHeader.module.css';

const QuizHeader = ({
  currentQuestion,
  totalQuestions,
  timeLeft,
  score,
  formatTime,
  getTimerClass
}) => {
  return (
    <div className={styles.battleHeader}>
      <div className={styles.questionCounter}>
        Q{currentQuestion + 1}/{totalQuestions}
      </div>
      <div className={`${styles.timerCircle} ${getTimerClass ? getTimerClass() : ''}`}>
        {formatTime ? formatTime(timeLeft) : timeLeft}
      </div>
      <div className={styles.scoreDisplay}>
        {score} pts
      </div>
    </div>
  );
};

export default QuizHeader;
