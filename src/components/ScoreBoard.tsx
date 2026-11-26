interface ScoreBoardProps {
  score: number;
  wordCount: number;
}

export function ScoreBoard({ score, wordCount }: ScoreBoardProps) {
  return (
    <div className="scoreboard">
      <div className="scoreboard-item">
        <span className="scoreboard-label">Puntaje</span>
        <span className="scoreboard-value">{score}</span>
      </div>
      <div className="scoreboard-item">
        <span className="scoreboard-label">Palabras</span>
        <span className="scoreboard-value">{wordCount}</span>
      </div>
    </div>
  );
}