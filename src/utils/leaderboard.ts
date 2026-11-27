
export interface ScoreEntry {
  score: number;
  wordCount: number;
  date: string;
}

const STORAGE_KEY = 'wordchain_leaderboard';

export function getLeaderboard(): (ScoreEntry | null)[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) as ScoreEntry[] : [];

    const board = Array(10).fill(null);
    data.forEach((entry, index) => {
        if (index < 10) board[index] = entry;
    });

    return board;
  } catch {
    return Array(10).fill(null);
  }
}

export function saveScore(score: number, wordCount: number): void {
  if (score === 0) return;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const current = raw ? JSON.parse(raw) as ScoreEntry[] : [];
    
    const isDuplicate = current.some(
      (entry) => entry.score === score && entry.wordCount === wordCount && entry.date === new Date().toLocaleDateString('es-AR')
    );
    
    if (isDuplicate) return;

    const newEntry: ScoreEntry = {
      score,
      wordCount,
      date: new Date().toLocaleDateString('es-AR'),
    };
    
    const updated = [...current, newEntry]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Error guardando el puntaje', e);
  }
}