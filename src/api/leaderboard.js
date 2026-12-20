const KEY = 'memory_leaderboard';

export const getLeaderboard = async () => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
};

export const saveScore = async (score) => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const current = await getLeaderboard();
  const updated = [...current, score]
    .sort((a, b) => a.moves - b.moves || a.time - b.time)
    .slice(0, 10);
  localStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
};