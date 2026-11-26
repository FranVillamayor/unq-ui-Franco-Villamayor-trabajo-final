interface GameOverProps {
  score: number;
  wordCount: number;
  chain: { word: string; points: number }[];
  onRestart: () => void;
}

export function GameOver({ score, wordCount, chain, onRestart }: GameOverProps) {
  return (
    <div className="game-over" role="dialog" aria-modal="true" aria-labelledby="game-over-title">
      <h2 id="game-over-title">¡Partida finalizada!</h2>
      <p className="game-over-score">
        Puntaje final: <strong>{score}</strong>
      </p>
      <p className="game-over-words">
        Palabras válidas encadenadas: <strong>{wordCount}</strong>
      </p>

      {chain.length > 0 && (
        <p className="game-over-chain">
          {chain.map((e) => e.word).join(' → ')}
        </p>
      )}

      <button onClick={onRestart} className="game-over-restart">
        Jugar de nuevo
      </button>
    </div>
  );
}