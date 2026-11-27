import { useState, useEffect, useCallback } from 'react';
import { getLeaderboard, saveScore, type ScoreEntry } from '../utils/leaderboard';

export function useLeaderboard(score: number, wordCount: number, isFinished: boolean) {
  const [board, setBoard] = useState<(ScoreEntry | null)[]>([]);

  const refresh = useCallback(() => {
    setBoard(getLeaderboard());
  }, []);

  useEffect(() => {
    if (isFinished) {
      saveScore(score, wordCount);
      refresh();
    }
  }, [isFinished, score, wordCount, refresh]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { board };
}