import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import { LuTrophy, LuMedal, LuScrollText, LuMap } from 'react-icons/lu';
import styles from './Results.module.css';
import { useGame } from '../../context/GameContext';
import Badge from '../../components/Badge/Badge';
import { badges } from '../../data/quizData';
import scoreTracker from '../../utils/scoreTracker';
import localStorageManager from '../../utils/localStorageManager';

const Results = () => {
  const navigate = useNavigate();
  const { gameState, resetGame } = useGame();
  const canvasRef = useRef(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [certificateDataUrl, setCertificateDataUrl] = useState(null);

  const totalScore = gameState.totalScore;
  const gradeInfo = scoreTracker.getGrade(totalScore);
  const passed = totalScore >= 300;
  const completedAll = gameState.completedLevels.length === 4;

  useEffect(() => {
    if (passed) setShowConfetti(true);

    // Save to leaderboard
    if (gameState.playerName) {
      localStorageManager.saveLeaderboardEntry({
        name: gameState.playerName,
        score: totalScore,
        badges: gameState.badges.length,
        grade: gradeInfo.grade
      });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const generateCertificateImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 600;

    // Background
    const gradient = ctx.createLinearGradient(0, 0, 800, 600);
    gradient.addColorStop(0, '#0f172a');
    gradient.addColorStop(1, '#1a1f3a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 800, 600);

    // Border
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 760, 560);

    // Inner border
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.3)';
    ctx.lineWidth = 1;
    ctx.strokeRect(30, 30, 740, 540);

    // Title
    ctx.fillStyle = '#6366f1';
    ctx.font = 'bold 36px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Certificate of Completion', 400, 100);

    // Subtitle
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '18px Inter, sans-serif';
    ctx.fillText('Intellismith Induction Journey', 400, 140);

    // Divider
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(200, 170);
    ctx.lineTo(600, 170);
    ctx.stroke();

    // Name
    ctx.fillStyle = '#ffffff';
    ctx.font = '14px Inter, sans-serif';
    ctx.fillText('This certifies that', 400, 220);

    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 32px Poppins, sans-serif';
    ctx.fillText(gameState.playerName || 'Learner', 400, 270);

    // Achievement
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '16px Inter, sans-serif';
    ctx.fillText('has successfully completed the', 400, 320);
    ctx.fillText('Intellismith Induction Program', 400, 345);

    // Score
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 24px Space Grotesk, monospace';
    ctx.fillText(`Score: ${totalScore} points | Grade: ${gradeInfo.grade}`, 400, 400);

    // Badges
    ctx.fillStyle = '#94a3b8';
    ctx.font = '14px Inter, sans-serif';
    ctx.fillText(`Badges Earned: ${gameState.badges.length}/4`, 400, 440);

    // Date
    ctx.fillStyle = '#64748b';
    ctx.font = '12px Inter, sans-serif';
    ctx.fillText(`Date: ${new Date().toLocaleDateString()}`, 400, 520);

    return canvas.toDataURL();
  };

  const handleViewCertificate = () => {
    const dataUrl = generateCertificateImage();
    setCertificateDataUrl(dataUrl);
    setShowCertificate(true);
  };

  const handleDownloadCertificate = () => {
    const dataUrl = certificateDataUrl || generateCertificateImage();
    const link = document.createElement('a');
    link.download = `intellismith-certificate-${gameState.playerName || 'learner'}.png`;
    link.href = dataUrl;
    link.click();
  };

  const handleRestart = () => {
    resetGame();
    navigate('/');
  };

  const leaderboard = localStorageManager.getLeaderboard();

  return (
    <div className={styles.container}>
      {showConfetti && <Confetti recycle={false} numberOfPieces={400} />}

      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className={styles.title}>Your Results</h1>
        <p className={styles.playerName}>{gameState.playerName}</p>
      </motion.div>

      {/* Grade Display */}
      <motion.div
        className={styles.gradeSection}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', delay: 0.3 }}
      >
        <div className={styles.gradeCircle} style={{ borderColor: gradeInfo.color }}>
          <span className={styles.gradeText} style={{ color: gradeInfo.color }}>
            {gradeInfo.grade}
          </span>
        </div>
        <div className={styles.gradeLabel} style={{ color: gradeInfo.color }}>
          {gradeInfo.label}
        </div>
        <div className={styles.totalScore}>{totalScore} points</div>
      </motion.div>

      {/* Stats */}
      <motion.div
        className={styles.statsGrid}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className={styles.statCard}>
          <span className={styles.statValue}>{gameState.completedLevels.length}/4</span>
          <span className={styles.statLabel}>Levels Completed</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{gameState.badges.length}/4</span>
          <span className={styles.statLabel}>Badges Earned</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{gradeInfo.grade}</span>
          <span className={styles.statLabel}>Overall Grade</span>
        </div>
      </motion.div>

      {/* Badges */}
      <motion.div
        className={styles.badgesSection}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <h2 className={styles.sectionTitle}><LuTrophy size={22} /> Badges Collected</h2>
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

      {/* Leaderboard */}
      {leaderboard.length > 0 && (
        <motion.div
          className={styles.leaderboardSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <h2 className={styles.sectionTitle}><LuMedal size={22} /> Leaderboard</h2>
          <div className={styles.leaderboardTable}>
            {leaderboard.map((entry, index) => (
              <div
                key={index}
                className={`${styles.leaderboardRow} ${entry.name === gameState.playerName && entry.score === totalScore ? styles.currentPlayer : ''}`}
              >
                <span className={styles.rank}>#{index + 1}</span>
                <span className={styles.lbName}>{entry.name}</span>
                <span className={styles.lbScore}>{entry.score} pts</span>
                <span className={styles.lbGrade}>{entry.grade}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Actions */}
      <motion.div
        className={styles.actions}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        {completedAll && (
          <>
            <button className={styles.certButton} onClick={handleViewCertificate}>
              <LuScrollText size={18} /> View Certificate
            </button>
            <button className={styles.downloadButton} onClick={handleDownloadCertificate}>
              <LuScrollText size={18} /> Download Certificate
            </button>
          </>
        )}
        <button className={styles.restartButton} onClick={handleRestart}>
          Play Again
        </button>
      </motion.div>

      {/* Floating Back to Level Map Button */}
      <motion.button
        className={styles.floatingMapButton}
        onClick={() => navigate('/levels')}
        initial={{ opacity: 0, x: 100, rotate: -10 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{
          delay: 1.3,
          type: 'spring',
          stiffness: 200,
          damping: 15
        }}
        whileHover={{
          scale: 1.1,
          rotate: 5,
          boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)'
        }}
        whileTap={{ scale: 0.95 }}
      >
        <LuMap size={20} />
      </motion.button>

      {/* Certificate Modal */}
      {showCertificate && (
        <motion.div
          className={styles.certificateModal}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowCertificate(false)}
        >
          <motion.div
            className={styles.certificateContent}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.closeButton}
              onClick={() => setShowCertificate(false)}
            >
              ✕
            </button>
            {certificateDataUrl && (
              <img
                src={certificateDataUrl}
                alt="Certificate"
                className={styles.certificateImage}
              />
            )}
            <div className={styles.modalActions}>
              <button className={styles.modalDownloadButton} onClick={handleDownloadCertificate}>
                <LuScrollText size={18} /> Download
              </button>
              <button className={styles.modalCloseButton} onClick={() => setShowCertificate(false)}>
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  );
};

export default Results;
