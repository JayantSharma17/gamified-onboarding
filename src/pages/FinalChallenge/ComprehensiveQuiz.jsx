import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { LuCrown } from 'react-icons/lu';
import styles from './ComprehensiveQuiz.module.css';
import { finalQuizQuestions } from '../../data/quizData';
import { useGame } from '../../context/GameContext';
import soundManager from '../../utils/soundManager';
import {
  QuizHeader,
  QuizProgressDots,
  QuizQuestionCard,
  QuizCompletionScreen
} from '../../components/Quiz';
import DebugBypassButton from '../../components/DebugBypassButton/DebugBypassButton';
import { MAX_LEVEL_SCORES } from '../../config/debugConfig';

const TOTAL_TIME = 300; // 5 minutes

const ComprehensiveQuiz = () => {
  const navigate = useNavigate();
  const { completeLevel } = useGame();

  const [countdown, setCountdown] = useState(3);
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const question = finalQuizQuestions[currentQ];
  const totalQuestions = finalQuizQuestions.length;

  // Countdown before start
  useEffect(() => {
    if (countdown <= 0) {
      setStarted(true);
      return;
    }
    const timer = setTimeout(() => setCountdown(prev => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  // Main timer
  useEffect(() => {
    if (!started || isComplete) return;
    if (timeLeft <= 0) {
      finishQuiz();
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, started, isComplete]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleAnswer = (answerIndex) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);

    const isCorrect = answerIndex === question.correct;
    const speedFactor = timeLeft / TOTAL_TIME;
    const points = isCorrect ? Math.floor(question.points * (0.5 + speedFactor * 0.5)) : 0;

    setAnswers(prev => [...prev, {
      questionId: question.id,
      selected: answerIndex,
      correct: isCorrect,
      points
    }]);

    if (isCorrect) {
      setScore(prev => prev + points);
      soundManager.play('success');
    } else {
      soundManager.play('wrong');
    }

    setTimeout(() => {
      if (currentQ + 1 >= totalQuestions) {
        finishQuiz();
      } else {
        setCurrentQ(prev => prev + 1);
        setSelectedAnswer(null);
      }
    }, 1500);
  };

  const finishQuiz = useCallback(() => {
    const passed = score >= 175; // roughly 70% of max
    setIsComplete(true);

    if (passed) {
      setShowConfetti(true);
      completeLevel(4, score, 'intellismithExpert');
      soundManager.play('finalVictory');
    } else {
      completeLevel(4, score, null);
      soundManager.play('levelComplete');
    }
  }, [score, completeLevel]); // eslint-disable-line react-hooks/exhaustive-deps

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const getTimerClass = () => {
    if (timeLeft <= 30) return styles.danger;
    if (timeLeft <= 60) return styles.warning;
    return '';
  };

  const handleDebugBypass = () => {
    const maxScore = MAX_LEVEL_SCORES[4];
    const allCorrectAnswers = finalQuizQuestions.map((q, idx) => ({
      questionId: q.id,
      selected: q.correct,
      correct: true,
      points: q.points
    }));
    setScore(maxScore);
    setAnswers(allCorrectAnswers);
    setIsComplete(true);
    setShowConfetti(true);
    completeLevel(4, maxScore, 'intellismithExpert');
    soundManager.play('finalVictory');
  };

  // Countdown screen
  if (!started) {
    return (
      <div className={styles.countdownScreen}>
        <AnimatePresence mode="wait">
          <motion.div
            key={countdown}
            className={styles.countdownNumber}
            initial={{ scale: 1.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {countdown > 0 ? countdown : 'GO!'}
          </motion.div>
        </AnimatePresence>
        <p className={styles.countdownLabel}>Final Challenge</p>
      </div>
    );
  }

  return (
    <div className={styles.fullscreenQuiz}>
      {showConfetti && <Confetti recycle={false} numberOfPieces={500} />}
      <DebugBypassButton onBypass={handleDebugBypass} levelNumber={4} />

      {!isComplete && (
        <>
          <QuizHeader
            currentQuestion={currentQ}
            totalQuestions={totalQuestions}
            timeLeft={timeLeft}
            score={score}
            formatTime={formatTime}
            getTimerClass={getTimerClass}
          />

          <QuizProgressDots
            questions={finalQuizQuestions}
            currentQuestion={currentQ}
            answers={answers}
          />

          <div className={styles.quizBody}>
            <QuizQuestionCard
              question={question}
              currentQuestion={currentQ}
              selectedAnswer={selectedAnswer}
              showResult={undefined}
              onAnswer={handleAnswer}
              showExplanation={false}
              showCategory={true}
            />
          </div>
        </>
      )}

      <AnimatePresence>
        {isComplete && (
          <QuizCompletionScreen
            score={score}
            correctCount={answers.filter(a => a.correct).length}
            totalQuestions={totalQuestions}
            badgeName={score >= 175 ? "Intellismith Expert" : null}
            badgeIcon={LuCrown}
            onContinue={() => navigate('/levels')}
            continueText="Back to Level Map"
            showSecondaryButton={true}
            onSecondaryAction={() => navigate('/results')}
            secondaryText="View Full Results"
            timeUsed={formatTime(TOTAL_TIME - timeLeft)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ComprehensiveQuiz;
