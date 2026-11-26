import { useCallback, useEffect, useRef, useState } from 'react';

const DEFAULT_DURATION = 15;

interface UseTimerOptions {
  duration?: number;
  onTimeout: () => void;
}

export function useTimer({ duration = DEFAULT_DURATION, onTimeout }: UseTimerOptions) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const onTimeoutRef = useRef(onTimeout);

  useEffect(() => {
    onTimeoutRef.current = onTimeout;
  }, [onTimeout]);

  useEffect(() => {
    if (!isRunning || isPaused) return;

    if (timeLeft <= 0) {
      setIsRunning(false);
      onTimeoutRef.current();
      return;
    }

    const id = window.setTimeout(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => window.clearTimeout(id);
  }, [isRunning, isPaused, timeLeft]);


  const reset = useCallback(() => {
    setTimeLeft(duration);
    setIsRunning(true);
    setIsPaused(false);
  }, [duration]);


  const stop = useCallback(() => {
    setIsRunning(false);
    setIsPaused(false);
  }, []);

  const pause = useCallback(() => setIsPaused(true), []);
  const resume = useCallback(() => setIsPaused(false), []);

  return { timeLeft, isRunning, isPaused, reset, stop, pause, resume };
}