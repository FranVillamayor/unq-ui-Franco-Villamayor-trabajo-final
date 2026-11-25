import { useWordGame } from "./hooks/useWordGame";
import { useState } from "react";


function App() {
  const game = useWordGame();
  const [input, setInput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await game.submitWord(input);
    if (ok) setInput('');
  };

  return (
    <div style={{ padding: 20 }}>
      <p>Estado: {game.status}</p>
      <p>Tiempo: {game.timeLeft}s</p>
      <p>Puntaje: {game.score}</p>
      <p>Error: {game.error ?? '—'}</p>
      <p>Cadena: {game.chain.map((e) => e.word).join(' → ') || '—'}</p>
      <form onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={game.isLoading || game.status === 'finished'}
        />
        <button disabled={game.isLoading || game.status === 'finished'}>Enviar</button>
      </form>
      <button onClick={game.resetGame}>Reiniciar</button>
    </div>
  );
}

export default App;