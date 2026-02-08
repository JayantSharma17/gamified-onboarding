import React from 'react';
import styles from './QuizProgressDots.module.css';

const QuizProgressDots = ({ questions, currentQuestion, answers }) => {
  return (
    <div className={styles.progressDots}>
      {questions.map((_, i) => (
        <div
          key={i}
          className={`
            ${styles.dot}
            ${i < currentQuestion ? (answers[i]?.correct ? styles.dotCorrect : styles.dotWrong) : ''}
            ${i === currentQuestion ? styles.dotCurrent : ''}
          `}
        />
      ))}
    </div>
  );
};

export default QuizProgressDots;
