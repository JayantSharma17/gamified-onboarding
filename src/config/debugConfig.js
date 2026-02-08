// Debug/God Mode Configuration
// Add usernames here to enable debug features (bypass levels, show answers, etc.)
export const DEBUG_USERS = [
  'test@123',
  'admin@intellismith',
  'dev@test'
];

// Max scores for each level (used in bypass mode)
export const MAX_LEVEL_SCORES = {
  1: 95,   // Level 1: Timeline Puzzle
  2: 150,  // Level 2: Matching Game
  3: 150,  // Level 3: Quiz Battle
  4: 250   // Level 4: Final Challenge
};

// Check if a username is a debug user
export const isDebugUser = (username) => {
  return DEBUG_USERS.includes(username);
};
