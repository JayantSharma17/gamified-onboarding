class ScoreTracker {
  constructor() {
    this.levelScores = {};
    this.bonuses = [];
  }

  calculateTimeBonus(timeRemaining, maxTime) {
    return Math.floor((timeRemaining / maxTime) * 50);
  }

  calculateStreakBonus(streak) {
    if (streak >= 5) return 50;
    if (streak >= 3) return 25;
    if (streak >= 2) return 10;
    return 0;
  }

  calculateComboMultiplier(combo) {
    return Math.min(combo, 5);
  }

  calculateLevelScore({ baseScore, timeRemaining, maxTime, streak, combo, livesRemaining }) {
    const timeBonus = this.calculateTimeBonus(timeRemaining || 0, maxTime || 1);
    const streakBonus = this.calculateStreakBonus(streak || 0);
    const comboMultiplier = this.calculateComboMultiplier(combo || 1);
    const livesBonus = (livesRemaining || 0) * 15;

    const total = Math.floor((baseScore + timeBonus + streakBonus + livesBonus) * comboMultiplier);

    return {
      baseScore,
      timeBonus,
      streakBonus,
      livesBonus,
      comboMultiplier,
      total
    };
  }

  setLevelScore(levelNumber, scoreBreakdown) {
    this.levelScores[levelNumber] = scoreBreakdown;
  }

  getLevelScore(levelNumber) {
    return this.levelScores[levelNumber] || null;
  }

  getTotalScore() {
    return Object.values(this.levelScores).reduce((sum, s) => sum + s.total, 0);
  }

  getAccuracy(correct, total) {
    if (total === 0) return 0;
    return Math.round((correct / total) * 100);
  }

  getGrade(totalScore) {
    if (totalScore >= 540) return { grade: 'S', label: 'Legendary', color: '#f59e0b' };
    if (totalScore >= 480) return { grade: 'A', label: 'Excellent', color: '#22c55e' };
    if (totalScore >= 420) return { grade: 'B', label: 'Great', color: '#3b82f6' };
    if (totalScore >= 360) return { grade: 'C', label: 'Good', color: '#8b5cf6' };
    if (totalScore >= 300) return { grade: 'D', label: 'Passed', color: '#f59e0b' };
    return { grade: 'F', label: 'Try Again', color: '#ef4444' };
  }
}

const scoreTracker = new ScoreTracker();
export default scoreTracker;
