import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { LuFlame } from 'react-icons/lu';
import styles from './QuizBattle.module.css';
import { quizQuestions } from '../../data/learningData';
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

const QUESTION_TIME = 15;

const QuizBattle = () => {
  const navigate = useNavigate();
  const { completeLevel } = useGame();

  const [currentQ, setCurrentQ] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [answers, setAnswers] = useState([]);

  const question = quizQuestions[currentQ];
  const totalQuestions = quizQuestions.length;

  // Timer
  useEffect(() => {
    if (isComplete || showResult) return;
    if (timeLeft <= 0) {
      handleTimeout();
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isComplete, showResult]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleTimeout = () => {
    setShowResult(true);
    setStreak(0);
    setAnswers(prev => [...prev, { questionId: question.id, correct: false }]);
    soundManager.play('wrong');
    setTimeout(advanceQuestion, 2000);
  };

  const handleAnswer = (answerIndex) => {
    if (showResult) return;

    setSelectedAnswer(answerIndex);
    setShowResult(true);

    const isCorrect = answerIndex === question.correct;

    if (isCorrect) {
      const speedBonus = Math.floor(timeLeft / QUESTION_TIME * 2);
      const newStreak = streak + 1;
      const streakBonus = newStreak >= 3 ? 5 : newStreak >= 2 ? 2 : 0;
      const points = question.points + speedBonus + streakBonus;

      setScore(prev => prev + points);
      setStreak(newStreak);
      setCorrectCount(prev => prev + 1);
      soundManager.play('success');
    } else {
      setStreak(0);
      soundManager.play('wrong');
    }

    setAnswers(prev => [...prev, { questionId: question.id, correct: isCorrect }]);
    setTimeout(advanceQuestion, 2500);
  };

  const advanceQuestion = useCallback(() => {
    if (currentQ + 1 >= totalQuestions) {
      finishQuiz();
    } else {
      setCurrentQ(prev => prev + 1);
      setTimeLeft(QUESTION_TIME);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  }, [currentQ, totalQuestions]); // eslint-disable-line react-hooks/exhaustive-deps

  const finishQuiz = () => {
    const baseScore = 50;
    const finalScore = score + baseScore;
    setScore(finalScore);
    setIsComplete(true);
    setShowConfetti(true);
    completeLevel(3, finalScore, 'knowledgeChamp');
    soundManager.play('levelComplete');
  };

  const getTimerClass = () => {
    if (timeLeft <= 5) return styles.timerDanger;
    if (timeLeft <= 10) return styles.timerWarning;
    return '';
  };

  const handleDebugBypass = () => {
    const maxScore = MAX_LEVEL_SCORES[3];
    setScore(maxScore);
    setCorrectCount(totalQuestions);
    setIsComplete(true);
    setShowConfetti(true);
    completeLevel(3, maxScore, 'knowledgeChamp');
    soundManager.play('levelComplete');
  };

  return (
    <div className={styles.container}>
      {showConfetti && <Confetti recycle={false} numberOfPieces={300} />}
      <DebugBypassButton onBypass={handleDebugBypass} levelNumber={3} />

      {!isComplete && (
        <>
          <QuizHeader
            currentQuestion={currentQ}
            totalQuestions={totalQuestions}
            timeLeft={timeLeft}
            score={score}
            getTimerClass={getTimerClass}
          />

          {streak > 1 && (
            <div className={styles.streakBadge}>
              <LuFlame size={18} /> {streak} Streak!
            </div>
          )}

          <QuizProgressDots
            questions={quizQuestions}
            currentQuestion={currentQ}
            answers={answers}
          />

          <QuizQuestionCard
            question={question}
            currentQuestion={currentQ}
            selectedAnswer={selectedAnswer}
            showResult={showResult}
            onAnswer={handleAnswer}
            showExplanation={true}
            showDifficulty={true}
          />
        </>
      )}

      <AnimatePresence>
        {isComplete && (
          <QuizCompletionScreen
            score={score}
            correctCount={correctCount}
            totalQuestions={totalQuestions}
            badgeName="Knowledge Champion"
            onContinue={() => navigate('/levels')}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default QuizBattle;
