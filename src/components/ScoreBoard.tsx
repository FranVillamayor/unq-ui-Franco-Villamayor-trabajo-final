interface ScoreBoardProps {
  score: number;
  wordCount: number;
  timeLeft: number;
  showTimer: boolean;
  total: number;
  nextLetter: string | null;
}

export function ScoreBoard({ score, timeLeft, showTimer, total, nextLetter }: ScoreBoardProps) {
  const percentage = Math.max(0, Math.min(100, (timeLeft / total) * 100));
  const timerLevel = timeLeft <= 3 ? 'danger' : timeLeft <= 7 ? 'warning' : '';

  return (
    <div className="stats">
      <div className="stat-card">
        <span className="stat-label">Puntaje</span>
        <span className="stat-value accent">{score}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Tiempo</span>
        <span className={`stat-value ${showTimer ? timerLevel : ''}`}>
          {showTimer ? `${timeLeft}s` : '—'}
        </span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Siguiente letra</span>
        <span className="stat-value" style={{ color: nextLetter ? 'var(--accent)' :  'var(--text-muted)'}}>{nextLetter ?? '—'}</span>
      </div>
      {showTimer && (
        <div className="timer-bar-wrap">
          <div
            className={`timer-bar-fill ${timerLevel}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      )}
    </div>
  );
}