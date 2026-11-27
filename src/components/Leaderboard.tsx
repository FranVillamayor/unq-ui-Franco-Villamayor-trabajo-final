import { useEffect, useState } from 'react';
import { getLeaderboard, type ScoreEntry } from '../utils/leaderboard';

interface LeaderboardProps {
  refreshTrigger: number; 
}

export function Leaderboard({ refreshTrigger }: LeaderboardProps) {
  const [board, setBoard] = useState<(ScoreEntry | null)[]>(Array(10).fill(null));

  useEffect(() => {
    setBoard(getLeaderboard());
  }, [refreshTrigger]);

  return (
    <div className="leaderboard-container">
      <h3 className="leaderboard-title">Top 10 Mejores Puntajes</h3>
      <ul className="leaderboard-list">
        {board.map((entry, index) => (
          <li key={index} className={`leaderboard-item ${!entry ? 'empty' : ''}`}>
            <span className="leaderboard-rank">#{index + 1}</span>
            {entry ? (
              <>
                <span className="leaderboard-score">{entry.score} pts</span>
                <span className="leaderboard-words">{entry.wordCount} palabras</span>
              </>
            ) : (
              <span className="leaderboard-placeholder">- - -</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}