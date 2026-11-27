import { useWordGame } from './hooks/useWordGame';
import { WordInput } from './components/WordInput';
import { WordChain } from './components/WordChain';
import { ScoreBoard } from './components/ScoreBoard';
import { ErrorMessage } from './components/ErrorMessage';
import { GameOver } from './components/GameOver';
import { Leaderboard } from './components/Leaderboard';
import { useState } from 'react';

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

  const lastWord = chain[chain.length - 1]?.word;
  const nextLetter = lastWord ? lastWord.slice(-1).toUpperCase() : null;
  const [leaderboardRefresh, setLeaderboardRefresh] = useState(0);

  const handleRestart = () => {
    resetGame();
    setLeaderboardRefresh((prev) => prev + 1);
  };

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
        nextLetter={nextLetter}
      />
      
      <section className="game-area">
        <WordChain chain={chain} />
        <ErrorMessage error={error} rejectedWord={lastRejectedWord} />
        <WordInput
          onSubmit={submitWord}
          disabled={isFinished}
          isLoading={isLoading}
          nextLetter={nextLetter}
        />
      </section>
       
      <div style={{maxWidth: '600px', margin: '0 auto', width: '100%'}}>
        <Leaderboard refreshTrigger={leaderboardRefresh} />
      </div>

      {isFinished && (
        <GameOver
          score={score}
          wordCount={chain.length}
          chain={chain}
          onRestart={handleRestart}
        />
      )}
    </main>
  );
}

export default App;