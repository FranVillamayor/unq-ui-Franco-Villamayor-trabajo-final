interface ScoreBoardProps {
  score: number;
  wordCount: number;
  timeLeft: number;
  showTimer: boolean;
  total: number;
}

export function ScoreBoard({ score, wordCount, timeLeft, showTimer, total }: ScoreBoardProps) {
  const percentage = Math.max(0, Math.min(100, (timeLeft / total) * 100));
  const timerLevel = timeLeft <= 3 ? 'danger' : timeLeft <= 7 ? 'warning' : '';

  return (
    <div className="stats">
      <div className="stat-card">
        <span className="stat-label">Puntaje</span>
        <span className="stat-value accent">{score}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Palabras</span>
        <span className="stat-value">{wordCount}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Tiempo</span>
        <span className={`stat-value ${showTimer ? timerLevel : ''}`}>
          {showTimer ? `${timeLeft}s` : '—'}
        </span>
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