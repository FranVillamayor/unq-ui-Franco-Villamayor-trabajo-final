interface TimerProps {
  timeLeft: number;
  total: number;
}

export function Timer({ timeLeft, total }: TimerProps) {
  const percentage = Math.max(0, Math.min(100, (timeLeft / total) * 100));
  const isLow = timeLeft <= 5;

  return (
    <div className={`timer ${isLow ? 'timer-low' : ''}`}>
      <span className="timer-label">{timeLeft}s</span>
      <div className="timer-bar">
        <div className="timer-bar-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}