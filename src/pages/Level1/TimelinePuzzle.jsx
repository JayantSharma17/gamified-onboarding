import React, { useState, useEffect, useCallback } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { LuPuzzle, LuTimer, LuLightbulb, LuCircleCheck, LuTrophy } from 'react-icons/lu';
import styles from './TimelinePuzzle.module.css';
import { timelineEvents } from '../../data/companyData';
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

const TimelinePuzzle = () => {
  const navigate = useNavigate();
  const { completeLevel } = useGame();
  const [items, setItems] = useState(() => shuffleArray(timelineEvents));
  const [timeLeft, setTimeLeft] = useState(180);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [correctPositions, setCorrectPositions] = useState({});
  const [shakeId, setShakeId] = useState(null);
  const [score, setScore] = useState(0);

  // Timer
  useEffect(() => {
    if (isComplete) return;
    if (timeLeft <= 0) {
      handleAutoComplete();
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isComplete]); // eslint-disable-line react-hooks/exhaustive-deps

  const checkOrder = useCallback((currentItems) => {
    const newCorrect = {};
    let allCorrect = true;
    currentItems.forEach((item, index) => {
      if (item.id === index + 1) {
        newCorrect[item.id] = true;
      } else {
        allCorrect = false;
      }
    });
    setCorrectPositions(newCorrect);
    return allCorrect;
  }, []);

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const newItems = Array.from(items);
    const [reordered] = newItems.splice(result.source.index, 1);
    newItems.splice(result.destination.index, 0, reordered);
    setItems(newItems);

    soundManager.play('click');

    const allCorrect = checkOrder(newItems);
    if (allCorrect) {
      handleComplete();
    } else {
      // Check if moved item is now incorrect
      const movedItem = reordered;
      const newIndex = result.destination.index;
      if (movedItem.id !== newIndex + 1) {
        setShakeId(movedItem.id);
        setTimeout(() => setShakeId(null), 500);
      }
    }
  };

  const handleHint = () => {
    if (hintsUsed >= 3) return;

    // Find first incorrect item and move it to correct position
    const newItems = [...items];
    const targetId = hintsUsed + 1; // Fix items in order
    const currentIndex = newItems.findIndex(item => item.id === targetId);
    const [item] = newItems.splice(currentIndex, 1);
    newItems.splice(targetId - 1, 0, item);

    setItems(newItems);
    setHintsUsed(prev => prev + 1);
    soundManager.play('click');

    const allCorrect = checkOrder(newItems);
    if (allCorrect) {
      handleComplete();
    }
  };

  const handleComplete = () => {
    const timeBonus = Math.floor(timeLeft / 20);
    const hintPenalty = hintsUsed * 5;
    const baseScore = 80;
    const totalScore = Math.max(0, baseScore + timeBonus - hintPenalty);

    setScore(totalScore);
    setIsComplete(true);
    setShowConfetti(true);
    completeLevel(1, totalScore, 'historian');
    soundManager.play('levelComplete');
  };

  const handleAutoComplete = () => {
    const sortedItems = [...timelineEvents];
    setItems(sortedItems);
    checkOrder(sortedItems);

    const totalScore = Math.max(0, 50 - (hintsUsed * 10));
    setScore(totalScore);
    setIsComplete(true);
    completeLevel(1, totalScore, 'historian');
    soundManager.play('levelComplete');
  };

  const handleDebugBypass = () => {
    const maxScore = MAX_LEVEL_SCORES[1];
    setScore(maxScore);
    setIsComplete(true);
    setShowConfetti(true);
    completeLevel(1, maxScore, 'historian');
    soundManager.play('levelComplete');
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className={styles.container}>
      {showConfetti && <Confetti recycle={false} numberOfPieces={300} />}
      <DebugBypassButton onBypass={handleDebugBypass} levelNumber={1} />

      <ScoreBoard score={score} streak={0} combo={1} />

      <div className={styles.header}>
        <h2 className={styles.title}><LuPuzzle size={24} /> Timeline Puzzle</h2>
        <p className={styles.instruction}>
          Drag and drop the events in chronological order
        </p>
      </div>

      <div className={styles.controls}>
        <div className={`${styles.timer} ${timeLeft <= 30 ? styles.timerDanger : timeLeft <= 60 ? styles.timerWarning : ''}`}>
          <LuTimer size={18} /> {formatTime(timeLeft)}
        </div>
        <button
          className={styles.hintButton}
          onClick={handleHint}
          disabled={hintsUsed >= 3 || isComplete}
        >
          <LuLightbulb size={16} /> Hint ({3 - hintsUsed} left)
        </button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="timeline">
          {(provided) => (
            <div
              className={styles.timelineTrack}
              {...provided.droppableProps}
              ref={provided.innerRef}
            >
              {items.map((item, index) => (
                <Draggable
                  key={item.id}
                  draggableId={String(item.id)}
                  index={index}
                  isDragDisabled={isComplete}
                >
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={`
                        ${styles.timelineCard}
                        ${correctPositions[item.id] ? styles.correct : ''}
                        ${shakeId === item.id ? styles.incorrect : ''}
                        ${snapshot.isDragging ? styles.dragging : ''}
                      `}
                    >
                      <div className={styles.yearBadge}>{item.year}</div>
                      <div className={styles.cardContent}>
                        <span className={styles.cardIcon}><Icon name={item.icon} size={22} /></span>
                        <div>
                          <h3 className={styles.eventTitle}>{item.event}</h3>
                          <p className={styles.eventDesc}>{item.description}</p>
                        </div>
                      </div>
                      {correctPositions[item.id] && (
                        <span className={styles.checkmark}><LuCircleCheck size={20} color="#22c55e" /></span>
                      )}
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <AnimatePresence>
        {isComplete && (
          <motion.div
            className={styles.completionOverlay}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <div className={styles.completionCard}>
              <div className={styles.completionIcon}><LuTrophy size={48} /></div>
              <h2 className={styles.completionTitle}>Level Complete!</h2>
              <p className={styles.completionScore}>Score: {score} points</p>
              <p className={styles.badgeEarned}>
                <LuTrophy size={18} /> Badge Earned: Company Historian
              </p>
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

export default TimelinePuzzle;
