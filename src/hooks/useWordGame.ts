import { useCallback, useState } from 'react';
import type { GameState, ErrorType } from '../types/game';
import { validateWord } from '../services/wordApi';
import {
  calculatePoints,
  getLocalValidationError,
  normalizeWord,
} from '../utils/validators';
import { saveScore } from '../utils/leaderboard';
import { useTimer } from './useTimer';

const INITIAL_STATE: GameState = {
  chain: [],
  score: 0,
  status: 'idle',
  error: null,
};

export function useWordGame() {
  const [state, setState] = useState<GameState>(INITIAL_STATE);
  const [isLoading, setIsLoading] = useState(false);
  const [lastRejectedWord, setLastRejectedWord] = useState<string | null>(null);
  const lastWord = state.chain[state.chain.length - 1]?.word;
  const nextLetter = lastWord ? lastWord.slice(-1).toUpperCase() : null;

  const finishGame = useCallback(() => {

    if(isLoading) return;

    setState((prev) => {
        if (prev.status === 'finished') return prev;
        
        saveScore(prev.score, prev.chain.length);
        
        return { ...prev, status: 'finished', error: null };
    });
    setLastRejectedWord(null);
  }, [isLoading]);

  const { timeLeft, isRunning, reset: resetTimer, stop: stopTimer, pause: pauseTimer, resume: resumeTimer } = useTimer({
    onTimeout: finishGame,
  });

  const setError = useCallback((error: ErrorType | null, rejectedWord?: string) => {
    setState((prev) => ({ ...prev, error }));
    setLastRejectedWord(error ? rejectedWord ?? null : null);
  }, []);

 
  const submitWord = useCallback(
    async (rawWord: string): Promise<boolean> => {
      const word = normalizeWord(rawWord);

      // Estado no jugable
      if (!word) return false;
      if (state.status === 'finished' || isLoading) return false;

      
      const localError = getLocalValidationError(word, state.chain);
      if (localError) {
        setError(localError, word);
        return false;
      }

      setIsLoading(true);
      pauseTimer();
      try {
        const exists = await validateWord(word);

        if (!exists) {
          setError('not_found', word);
          resumeTimer();
          return false;
        }

        
        const points = calculatePoints(word);
        setState((prev) => ({
          chain: [...prev.chain, { word, points }],
          score: prev.score + points,
          status: 'playing',
          error: null,
        }));
        setLastRejectedWord(null);
        resetTimer();
        return true;
      } catch {
        setError('network', word);
        resetTimer();
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    [state.chain, state.status, isLoading, setError, resetTimer, pauseTimer, resumeTimer],
  );

  const resetGame = useCallback(() => {
    stopTimer();
    setState(INITIAL_STATE);
    setLastRejectedWord(null);
    setIsLoading(false);
  }, [stopTimer]);

  return {
    ...state,
    timeLeft,
    isRunning,
    isLoading,
    lastRejectedWord,
    nextLetter,
    submitWord,
    resetGame,
  };
}