import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LuGamepad2, LuArrowRight, LuTrophy, LuZap, LuBrain,
  LuSparkles, LuRocket, LuTarget, LuStar, LuShield,
  LuBuilding2, LuLaptop, LuBookOpen, LuCrown, LuUser
} from 'react-icons/lu';
import styles from './Welcome.module.css';
import SoundToggle from '../../components/SoundToggle/SoundToggle';
import ThemeToggle from '../../components/ThemeToggle/ThemeToggle';
import { useGame } from '../../context/GameContext';
import soundManager from '../../utils/soundManager';

const floatingIcons = [
  { Icon: LuRocket, delay: 0, x: -180, y: -120, size: 28, color: '#6366f1' },
  { Icon: LuTarget, delay: 0.3, x: 200, y: -80, size: 24, color: '#10b981' },
  { Icon: LuStar, delay: 0.6, x: -220, y: 60, size: 22, color: '#f59e0b' },
  { Icon: LuShield, delay: 0.9, x: 240, y: 100, size: 26, color: '#8b5cf6' },
  { Icon: LuSparkles, delay: 1.2, x: -140, y: 140, size: 20, color: '#06b6d4' },
  { Icon: LuZap, delay: 1.5, x: 160, y: -140, size: 22, color: '#f59e0b' },
];

const journeyLevels = [
  { icon: LuBuilding2, label: 'Company Story', color: '#3b82f6' },
  { icon: LuLaptop, label: 'Tech Solutions', color: '#10b981' },
  { icon: LuBookOpen, label: 'L&D Innovation', color: '#f59e0b' },
  { icon: LuCrown, label: 'Final Challenge', color: '#8b5cf6' },
];

const features = [
  {
    icon: LuTrophy,
    title: 'Earn Badges',
    description: 'Unlock achievements as you master each level',
    gradient: 'linear-gradient(135deg, #f59e0b, #ff6b6b)',
  },
  {
    icon: LuZap,
    title: 'Score Points',
    description: 'Build combos and climb the leaderboard',
    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  },
  {
    icon: LuBrain,
    title: 'Learn & Grow',
    description: 'Discover Intellismith through interactive challenges',
    gradient: 'linear-gradient(135deg, #10b981, #06b6d4)',
  },
];

const Welcome = () => {
  const navigate = useNavigate();
  const { setPlayerName, gameState } = useGame();
  const [name, setName] = useState('');
  const [showInput, setShowInput] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingDone, setLoadingDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoadingDone(true), 1700);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => setShowInput(true), 800);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  const handleStart = () => {
    if (name.trim()) {
      soundManager.play('click');
      setPlayerName(name.trim());
      setTimeout(() => navigate('/levels'), 300);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleStart();
  };

  return (
    <>
      {/* Loading Screen with fade-out */}
      <AnimatePresence onExitComplete={() => setIsLoading(false)}>
        {!loadingDone && (
          <motion.div
            key="loading"
            className={styles.loadingScreen}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            <div className={styles.loadingLogo}>
              <motion.span
                className={styles.loadingText}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                Intellismith
              </motion.span>
              <div className={styles.loadingBar}>
                <div className={styles.loadingFill}></div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Welcome Content */}
      {!isLoading && (
        <div className={styles.welcomeContainer}>
          <div className={styles.soundToggleCorner}>
            <ThemeToggle />
            <SoundToggle />
          </div>

          <motion.div
            className={styles.content}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {/* Hero Section */}
            <div className={styles.heroSection}>
              {/* Orbital ring decorations */}
              <div className={styles.orbitalRings}>
                <div className={styles.ring1}></div>
                <div className={styles.ring2}></div>
                <div className={styles.ring3}></div>
              </div>

              {/* Floating icons */}
              <div className={styles.floatingIcons}>
                {floatingIcons.map((item, i) => (
                  <motion.div
                    key={i}
                    className={styles.floatingIcon}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + item.delay, type: 'spring', stiffness: 200 }}
                    style={{
                      '--float-x': `${item.x}px`,
                      '--float-y': `${item.y}px`,
                      '--float-delay': `${item.delay}s`,
                    }}
                  >
                    <item.Icon size={item.size} color={item.color} />
                  </motion.div>
                ))}
              </div>

              {/* Central logo icon */}
              <motion.div
                className={styles.logoIcon}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 150, damping: 15, delay: 0.2 }}
              >
                <div className={styles.logoGlow}></div>
                <LuGamepad2 size={56} />
              </motion.div>

              {/* Title */}
              <motion.h1
                className={styles.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <span className={styles.titleGradient}>Intellismith</span>
                <br />
                <span className={styles.subtitle}>Induction Journey</span>
              </motion.h1>

              <motion.p
                className={styles.tagline}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                An interactive gamified onboarding experience
              </motion.p>
            </div>

            {/* Journey Preview */}
            <motion.div
              className={styles.journeyPreview}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <div className={styles.journeyPath}>
                <div className={styles.journeyLine}></div>
                {journeyLevels.map((level, i) => (
                  <motion.div
                    key={i}
                    className={styles.journeyNode}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.7 + i * 0.15, type: 'spring', stiffness: 300 }}
                  >
                    <div
                      className={styles.journeyDot}
                      style={{ background: level.color }}
                    >
                      <level.icon size={16} color="white" />
                    </div>
                    <span className={styles.journeyLabel}>{level.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA Card */}
            <AnimatePresence>
              {showInput && (
                <motion.div
                  className={styles.ctaCard}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, type: 'spring', stiffness: 120 }}
                >
                  <div className={styles.ctaGlow}></div>
                  <div className={styles.inputSection}>
                    <label className={styles.inputLabel}>
                      <LuSparkles className={styles.labelIcon} />
                      What's your name, adventurer?
                    </label>
                    <div className={styles.inputWrapper}>
                      <LuUser className={styles.inputIcon} />
                      <input
                        type="text"
                        className={styles.nameInput}
                        placeholder="Enter your name..."
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onKeyDown={handleKeyDown}
                        maxLength={30}
                        autoFocus
                      />
                      <div className={styles.inputHighlight}></div>
                    </div>

                    <motion.button
                      className={`${styles.startButton} ${!name.trim() ? styles.disabled : ''}`}
                      onClick={handleStart}
                      disabled={!name.trim()}
                      whileHover={name.trim() ? { scale: 1.03 } : {}}
                      whileTap={name.trim() ? { scale: 0.97 } : {}}
                    >
                      <span className={styles.buttonShimmer}></span>
                      <span className={styles.buttonContent}>
                        <span>Start Your Journey</span>
                        <LuArrowRight size={20} className={styles.buttonArrow} />
                      </span>
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Feature Cards */}
            <AnimatePresence>
              {showInput && (
                <motion.div
                  className={styles.featuresGrid}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  {features.map((feature, i) => (
                    <motion.div
                      key={i}
                      className={styles.featureCard}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.15, duration: 0.5 }}
                      whileHover={{ y: -6, scale: 1.02 }}
                    >
                      <div
                        className={styles.featureIconWrap}
                        style={{ background: feature.gradient }}
                      >
                        <feature.icon size={24} color="white" />
                      </div>
                      <h3 className={styles.featureTitle}>{feature.title}</h3>
                      <p className={styles.featureDesc}>{feature.description}</p>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Resume Banner */}
          {gameState.playerName && (
            <motion.div
              className={styles.resumeBanner}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className={styles.resumeContent}>
                <LuSparkles size={20} className={styles.resumeIcon} />
                <p>Welcome back, <strong>{gameState.playerName}</strong>!</p>
              </div>
              <button className={styles.resumeButton} onClick={() => navigate('/levels')}>
                Resume Journey
                <LuArrowRight size={16} />
              </button>
            </motion.div>
          )}
        </div>
      )}
    </>
  );
};

export default Welcome;
