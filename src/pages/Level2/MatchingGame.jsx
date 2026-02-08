import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { LuGamepad2, LuTimer, LuHeart, LuSparkles, LuAward, LuMicroscope } from 'react-icons/lu';
import styles from './MatchingGame.module.css';
import { techCards } from '../../data/technologyData';
import { useGame } from '../../context/GameContext';
import { Icon } from '../../utils/iconMap';
import ScoreBoard from '../../components/ScoreBoard/ScoreBoard';
import soundManager from '../../utils/soundManager';
import DebugBypassButton from '../../components/DebugBypassButton/DebugBypassButton';
import { MAX_LEVEL_SCORES } from '../../config/debugConfig';

const shuffleArray = (arr) => {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const MatchingGame = () => {
  const navigate = useNavigate();
  const { completeLevel } = useGame();

  const [techItems] = useState(() => shuffleArray(techCards));
  const [useCaseItems] = useState(() => shuffleArray(techCards));
  const [selectedTech, setSelectedTech] = useState(null);
  const [selectedUseCase, setSelectedUseCase] = useState(null);
  const [matched, setMatched] = useState([]);
  const [lives, setLives] = useState(3);
  const [combo, setCombo] = useState(1);
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(240);
  const [isComplete, setIsComplete] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showCombo, setShowCombo] = useState(false);
  const [comboText, setComboText] = useState('');
  const [wrongPair, setWrongPair] = useState(null);

  // Timer
  useEffect(() => {
    if (isComplete || lives <= 0) return;
    if (timeLeft <= 0) {
      handleGameEnd();
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isComplete, lives]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleGameEnd = useCallback(() => {
    const timeBonus = Math.floor(timeLeft / 20);
    const livesBonus = lives * 10;
    const baseScore = 100;
    const totalScore = Math.max(0, score + baseScore + timeBonus + livesBonus);

    setScore(totalScore);
    setIsComplete(true);
    setShowConfetti(true);
    completeLevel(2, totalScore, 'techExplorer');
    soundManager.play('levelComplete');
  }, [timeLeft, lives, score, completeLevel]);

  const handleDebugBypass = () => {
    const maxScore = MAX_LEVEL_SCORES[2];
    setScore(maxScore);
    setIsComplete(true);
    setShowConfetti(true);
    completeLevel(2, maxScore, 'techExplorer');
    soundManager.play('levelComplete');
  };

  useEffect(() => {
    if (matched.length === techCards.length && matched.length > 0) {
      handleGameEnd();
    }
  }, [matched, handleGameEnd]);

  const handleTechSelect = (card) => {
    if (matched.includes(card.id) || isComplete) return;
    soundManager.play('click');
    setSelectedTech(card);

    if (selectedUseCase) {
      checkMatch(card, selectedUseCase);
    }
  };

  const handleUseCaseSelect = (card) => {
    if (matched.includes(card.id) || isComplete) return;
    soundManager.play('click');
    setSelectedUseCase(card);

    if (selectedTech) {
      checkMatch(selectedTech, card);
    }
  };

  const checkMatch = (tech, useCase) => {
    if (tech.id === useCase.id) {
      // Correct match
      setMatched(prev => [...prev, tech.id]);
      const newStreak = streak + 1;
      const newCombo = Math.min(combo + 0.5, 4);
      setStreak(newStreak);
      setCombo(newCombo);
      setScore(prev => prev + Math.floor(30 * newCombo));
      soundManager.play('success');

      if (newStreak >= 2) {
        setComboText(`x${newCombo} Combo!`);
        setShowCombo(true);
        setTimeout(() => setShowCombo(false), 1000);
      }
    } else {
      // Wrong match
      setWrongPair({ tech: tech.id, useCase: useCase.id });
      setTimeout(() => setWrongPair(null), 600);
      setLives(prev => prev - 1);
      setStreak(0);
      setCombo(1);
      soundManager.play('wrong');

      if (lives - 1 <= 0) {
        handleGameEnd();
      }
    }

    setSelectedTech(null);
    setSelectedUseCase(null);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className={styles.container}>
      {showConfetti && <Confetti recycle={false} numberOfPieces={300} />}
      <DebugBypassButton onBypass={handleDebugBypass} levelNumber={2} />

      <ScoreBoard score={score} streak={streak} combo={combo} />

      <div className={styles.header}>
        <h2 className={styles.title}><LuGamepad2 size={24} /> Matching Game</h2>
        <p className={styles.instruction}>
          Match each technology with its use case
        </p>
      </div>

      <div className={styles.controls}>
        <div className={`${styles.timer} ${timeLeft <= 30 ? styles.timerDanger : timeLeft <= 60 ? styles.timerWarning : ''}`}>
          <LuTimer size={18} /> {formatTime(timeLeft)}
        </div>
        <div className={styles.livesContainer}>
          {[1, 2, 3].map(i => (
            <span key={i} className={`${styles.heart} ${i > lives ? styles.heartLost : ''}`}>
              <LuHeart size={18} />
            </span>
          ))}
        </div>
      </div>

      <div className={styles.gameBoard}>
        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Technologies</h3>
          {techItems.map(card => (
            <div
              key={`tech-${card.id}`}
              className={`
                ${styles.matchCard}
                ${matched.includes(card.id) ? styles.matched : ''}
                ${selectedTech?.id === card.id ? styles.selected : ''}
                ${wrongPair?.tech === card.id ? styles.wrong : ''}
              `}
              onClick={() => handleTechSelect(card)}
            >
              <span className={styles.matchIcon}><Icon name={card.icon} size={20} /></span>
              <span className={styles.matchText}>{card.technology}</span>
              <span className={styles.matchDesc}>{card.description}</span>
            </div>
          ))}
        </div>

        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Use Cases</h3>
          {useCaseItems.map(card => (
            <div
              key={`use-${card.id}`}
              className={`
                ${styles.matchCard}
                ${matched.includes(card.id) ? styles.matched : ''}
                ${selectedUseCase?.id === card.id ? styles.selected : ''}
                ${wrongPair?.useCase === card.id ? styles.wrong : ''}
              `}
              onClick={() => handleUseCaseSelect(card)}
            >
              <span className={styles.matchText}>{card.useCase}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Combo Display */}
      <AnimatePresence>
        {showCombo && (
          <motion.div
            className={styles.comboDisplay}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
          >
            {comboText}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completion Overlay */}
      <AnimatePresence>
        {isComplete && (
          <motion.div
            className={styles.completionOverlay}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <div className={styles.completionCard}>
              <div className={styles.completionIcon}>
                {lives > 0 ? <LuSparkles size={48} /> : <LuAward size={48} />}
              </div>
              <h2 className={styles.completionTitle}>
                {lives > 0 ? 'Level Complete!' : 'Game Over'}
              </h2>
              <p className={styles.completionScore}>Score: {score} points</p>
              <p className={styles.matchCount}>
                Matches: {matched.length}/{techCards.length}
              </p>
              {lives > 0 && (
                <p className={styles.badgeEarned}>
                  <LuMicroscope size={18} /> Badge Earned: Tech Explorer
                </p>
              )}
              <button
                className={styles.continueButton}
                onClick={() => navigate('/levels')}
              >
                Continue to Level Map
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MatchingGame;
