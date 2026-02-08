import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LuBuilding2, LuLaptop, LuBookOpen, LuCrown, LuCheck, LuCircleCheck,
  LuLock, LuSparkles, LuTrophy, LuArrowRight, LuRotateCcw
} from 'react-icons/lu';
import styles from './LevelMap.module.css';
import Badge from '../../components/Badge/Badge';
import ProgressBar from '../../components/ProgressBar/ProgressBar';
import CharacterGuide from '../../components/CharacterGuide/CharacterGuide';
import { useGame } from '../../context/GameContext';
import { badges } from '../../data/quizData';
import soundManager from '../../utils/soundManager';

const levelIcons = {
  1: LuBuilding2,
  2: LuLaptop,
  3: LuBookOpen,
  4: LuCrown,
};

const levels = [
  {
    level: 1,
    title: 'Company Overview',
    description: 'Learn about Intellismith\'s history and milestones',
    path: '/level/1',
    gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
    shadowColor: 'rgba(59, 130, 246, 0.35)',
    tag: 'Timeline Puzzle'
  },
  {
    level: 2,
    title: 'Technology Solutions',
    description: 'Discover our technology services and capabilities',
    path: '/level/2',
    gradient: 'linear-gradient(135deg, #10b981, #22c55e)',
    shadowColor: 'rgba(16, 185, 129, 0.35)',
    tag: 'Matching Game'
  },
  {
    level: 3,
    title: 'Learning & Development',
    description: 'Explore our L&D innovations and methodologies',
    path: '/level/3',
    gradient: 'linear-gradient(135deg, #f59e0b, #ff6b6b)',
    shadowColor: 'rgba(245, 158, 11, 0.35)',
    tag: 'Quiz Battle'
  },
  {
    level: 4,
    title: 'Final Challenge',
    description: 'Prove your knowledge in the ultimate quiz',
    path: '/level/final',
    gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
    shadowColor: 'rgba(139, 92, 246, 0.35)',
    tag: 'Comprehensive Quiz'
  }
];

const guideMessages = [
  "Welcome to the level map! Start with Level 1 to begin your journey.",
  "Great start! Keep going to unlock new challenges!",
  "You're making amazing progress! Almost there!",
  "The final challenge awaits - show what you've learned!",
  "Incredible! You've completed all levels! Check your results!"
];

const LevelMap = () => {
  const navigate = useNavigate();
  const { gameState } = useGame();
  const [showGuide, setShowGuide] = useState(false);
  const [guideMessage, setGuideMessage] = useState('');

  const completedCount = gameState.completedLevels.length;
  const displayLevel = Math.min(completedCount + 1, 4);

  useEffect(() => {
    const msgIndex = Math.min(completedCount, guideMessages.length - 1);
    setGuideMessage(guideMessages[msgIndex]);
    const timer = setTimeout(() => setShowGuide(true), 1000);
    return () => clearTimeout(timer);
  }, [completedCount]);

  const isLevelLocked = (levelNum) => {
    if (levelNum === 1) return false;
    return !gameState.completedLevels.includes(levelNum - 1);
  };

  const isLevelCompleted = (levelNum) => {
    return gameState.completedLevels.includes(levelNum);
  };

  const isCurrentLevel = (levelNum) => {
    if (levelNum === 1 && completedCount === 0) return true;
    return gameState.currentLevel === levelNum - 1 &&
           !gameState.completedLevels.includes(levelNum);
  };

  const handleLevelClick = (level) => {
    if (!isLevelLocked(level.level)) {
      soundManager.play('click');
      navigate(level.path);
    }
  };

  return (
    <div className={styles.mapContainer}>
      {/* Header Section */}
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className={styles.playerBadge}>
          <div className={styles.playerAvatar}>
            {gameState.playerName ? gameState.playerName.charAt(0).toUpperCase() : '?'}
          </div>
          <div className={styles.playerInfo}>
            <h1 className={styles.playerNameText}>
              {gameState.playerName ? `${gameState.playerName}'s Journey` : 'Your Journey'}
            </h1>
            <span className={styles.playerStats}>
              {completedCount}/4 Levels &bull; {gameState.badges.length} Badges &bull; {gameState.totalScore} pts
            </span>
          </div>
        </div>
        <ProgressBar
          progress={gameState.progress}
          currentLevel={displayLevel}
          totalLevels={4}
        />
      </motion.div>

      {/* Level Cards - Vertical Path */}
      <div className={styles.levelPath}>
        {/* Vertical connecting line */}
        <div className={styles.pathLineVertical}>
          <div
            className={styles.pathLineFill}
            style={{ height: `${gameState.progress}%` }}
          />
        </div>

        {levels.map((level, index) => {
          const locked = isLevelLocked(level.level);
          const completed = isLevelCompleted(level.level);
          const current = isCurrentLevel(level.level);

          return (
            <motion.div
              key={level.level}
              className={`${styles.levelRow} ${index % 2 === 0 ? styles.rowLeft : styles.rowRight}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.15, duration: 0.5, type: 'spring' }}
            >
              {/* Node on the path */}
              <div className={`${styles.pathNode} ${completed ? styles.pathNodeCompleted : ''} ${current ? styles.pathNodeCurrent : ''} ${locked ? styles.pathNodeLocked : ''}`}>
                <span>{completed ? <LuCheck size={18} /> : level.level}</span>
              </div>

              {/* Level Card */}
              <div
                className={`
                  ${styles.levelCard}
                  ${locked ? styles.locked : ''}
                  ${completed ? styles.completed : ''}
                  ${current ? styles.current : ''}
                `}
                onClick={() => handleLevelClick(level)}
                role="button"
                tabIndex={locked ? -1 : 0}
                style={{
                  '--card-gradient': level.gradient,
                  '--card-shadow': level.shadowColor
                }}
              >
                {/* Gradient top stripe */}
                <div className={styles.cardStripe} style={{ background: level.gradient }} />

                <div className={styles.cardBody}>
                  <div className={styles.cardHeader}>
                    <div className={styles.cardIconWrap} style={{ background: level.gradient }}>
                      <span className={styles.cardIcon}>
                        {React.createElement(levelIcons[level.level], { size: 24, color: 'white' })}
                      </span>
                    </div>
                    <div className={styles.cardMeta}>
                      <span className={styles.levelTag}>Level {level.level}</span>
                      <h3 className={styles.cardTitle}>{level.title}</h3>
                    </div>
                    {completed && <div className={styles.statusIcon}><LuCircleCheck size={22} color="#22c55e" /></div>}
                    {locked && <div className={styles.statusIcon}><LuLock size={20} /></div>}
                  </div>
                  <p className={styles.cardDesc}>{level.description}</p>
                  <div className={styles.cardFooter}>
                    <span className={styles.gameType}>{level.tag}</span>
                    {!locked && !completed && (
                      <span className={styles.playButton}>Play <LuArrowRight size={16} /></span>
                    )}
                    {completed && (
                      <span className={styles.replayButton}>Replay <LuRotateCcw size={14} /></span>
                    )}
                  </div>
                </div>

                {current && <div className={styles.currentPulse} />}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Results Button when all done */}
      {completedCount === 4 && (
        <motion.div
          className={styles.resultsSection}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, type: 'spring' }}
        >
          <div className={styles.resultsCard}>
            <span className={styles.resultsEmoji}><LuSparkles size={48} /></span>
            <h2 className={styles.resultsTitle}>Journey Complete!</h2>
            <p className={styles.resultsText}>
              You've conquered all levels. View your final results and download your certificate.
            </p>
            <button
              className={styles.resultsBtn}
              onClick={() => { soundManager.play('click'); navigate('/results'); }}
            >
              <span>View Results & Certificate</span>
              <LuArrowRight size={18} />
            </button>
          </div>
        </motion.div>
      )}

      {/* Trophy Case */}
      <motion.div
        className={styles.trophyCase}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h2 className={styles.trophyTitle}>
          <LuTrophy size={24} /> Trophy Case
        </h2>
        <div className={styles.badgesGrid}>
          {badges.map(badge => (
            <Badge
              key={badge.id}
              name={badge.name}
              description={badge.description}
              icon={badge.icon}
              rarity={badge.rarity}
              unlocked={gameState.badges.includes(badge.id)}
            />
          ))}
        </div>
      </motion.div>

      <CharacterGuide message={guideMessage} show={showGuide} />
    </div>
  );
};

export default LevelMap;
