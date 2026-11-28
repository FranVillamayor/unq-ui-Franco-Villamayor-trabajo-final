import type { WordEntry } from '../types/game';
import flechaUrl from '../assets/flecha.svg';

interface GameOverProps {
  score: number;
  wordCount: number;
  chain: WordEntry[];
  onRestart: () => void;
}

export function GameOver({ score, wordCount, chain, onRestart }: GameOverProps) {

  return (
    <div className="game-over-overlay">
      <div className="game-over" role="dialog" aria-modal="true" aria-labelledby="game-over-title">
        <h2 id="game-over-title">¡Se acabó el tiempo!</h2>

        <div className="game-over-stats">
          <div className="game-over-stat">
            <span className="game-over-stat-label">Puntaje </span>
            <span className="game-over-stat-value">{score}</span>
          </div>
          <div className="game-over-stat">
            <span className="game-over-stat-label">Palabras </span>
            <span className="game-over-stat-value">{wordCount}</span>
          </div>
        </div>

        {chain.length > 0 && (
          <div className="game-over-chain">
            {chain.map((e, index) => (
              <span key={index} className="game-over-chain-word">
                {e.word}
                {index < chain.length - 1 && (
                  <img 
                    src={flechaUrl} 
                    alt="flecha" 
                    className="chain-arrow" 
                  />
                )}
              </span>
            ))}
          </div>
        )}


        <button onClick={onRestart}>Jugar de nuevo</button>
      </div>
    </div>
  );
}