const STORAGE_KEY = 'intellismith-progress';
const LEADERBOARD_KEY = 'intellismith-leaderboard';

const localStorageManager = {
  saveProgress(gameState) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    } catch (e) {
      console.warn('Could not save to localStorage:', e);
    }
  },

  loadProgress() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.warn('Could not load from localStorage:', e);
      return null;
    }
  },

  clearProgress() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn('Could not clear localStorage:', e);
    }
  },

  saveLeaderboardEntry(entry) {
    try {
      const leaderboard = this.getLeaderboard();
      leaderboard.push({
        ...entry,
        date: new Date().toISOString()
      });
      leaderboard.sort((a, b) => b.score - a.score);
      const top10 = leaderboard.slice(0, 10);
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(top10));
      return top10;
    } catch (e) {
      console.warn('Could not save leaderboard:', e);
      return [];
    }
  },

  getLeaderboard() {
    try {
      const data = localStorage.getItem(LEADERBOARD_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }
};

export default localStorageManager;
