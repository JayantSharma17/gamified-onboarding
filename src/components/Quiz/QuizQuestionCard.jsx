import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './QuizQuestionCard.module.css';

const QuizQuestionCard = ({
  question,
  currentQuestion,
  selectedAnswer,
  showResult,
  onAnswer,
  showExplanation = false,
  showDifficulty = false,
  showCategory = false
}) => {
  return (
    <motion.div
      key={currentQuestion}
      className={styles.questionCard}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      {showDifficulty && question.difficulty && (
        <div className={styles.difficultyBadge} data-difficulty={question.difficulty}>
          {question.difficulty}
        </div>
      )}

      {showCategory && question.category && (
        <div className={styles.categoryTag}>{question.category}</div>
      )}

      <h2 className={styles.questionText}>{question.question}</h2>

      <div className={styles.optionsGrid}>
        {question.options.map((option, index) => {
          let optionClass = styles.optionButton;
          if (showResult !== undefined && showResult) {
            if (index === question.correct) {
              optionClass += ` ${styles.correct}`;
            } else if (index === selectedAnswer && index !== question.correct) {
              optionClass += ` ${styles.incorrect}`;
            }
          } else if (selectedAnswer !== null) {
            if (index === question.correct) {
              optionClass += ` ${styles.correct}`;
            } else if (index === selectedAnswer) {
              optionClass += ` ${styles.incorrect}`;
            }
          }

          if (index === selectedAnswer && (showResult === undefined || !showResult)) {
            optionClass += ` ${styles.selected}`;
          }

          return (
            <button
              key={index}
              className={optionClass}
              onClick={() => onAnswer(index)}
              disabled={selectedAnswer !== null || (showResult !== undefined && showResult)}
            >
              <span className={styles.optionLetter}>
                {String.fromCharCode(65 + index)}
              </span>
              <span>{option}</span>
            </button>
          );
        })}
      </div>

      {showExplanation && showResult && question.explanation && (
        <AnimatePresence>
          <motion.div
            className={styles.explanation}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
          >
            <p>{question.explanation}</p>
          </motion.div>
        </AnimatePresence>
      )}
    </motion.div>
  );
};

export default QuizQuestionCard;
