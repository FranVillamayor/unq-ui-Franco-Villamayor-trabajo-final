import { useWordGame } from './hooks/useWordGame';
import { WordInput } from './components/WordInput';
import { WordChain } from './components/WordChain';
import { ScoreBoard } from './components/ScoreBoard';
import { ErrorMessage } from './components/ErrorMessage';
import { GameOver } from './components/GameOver';

const TURN_DURATION = 15;

function App() {
  const {
    chain,
    score,
    status,
    error,
    timeLeft,
    isLoading,
    lastRejectedWord,
    submitWord,
    resetGame,
  } = useWordGame();

  const isFinished = status === 'finished';

  return (
    <main className="app">
      <header className="app-header">
        <h1>Palabras Encadenadas</h1>
        <p>Formá la cadena más larga antes de que se acabe el tiempo</p>
      </header>

      <ScoreBoard
        score={score}
        wordCount={chain.length}
        timeLeft={timeLeft}
        showTimer={status !== 'idle'}
        total={TURN_DURATION}
      />

      <section className="game-area">
        <WordChain chain={chain} />
        <ErrorMessage error={error} rejectedWord={lastRejectedWord} />
        <WordInput
          onSubmit={submitWord}
          disabled={isFinished}
          isLoading={isLoading}
        />
      </section>

      {isFinished && (
        <GameOver
          score={score}
          wordCount={chain.length}
          chain={chain}
          onRestart={resetGame}
        />
      )}
    </main>
  );
}

export default App;