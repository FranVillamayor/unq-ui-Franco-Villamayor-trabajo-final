import type { WordEntry } from '../types/game';

interface WordChainProps {
  chain: WordEntry[];
}

export function WordChain({ chain }: WordChainProps) {
  if (chain.length === 0) {
    return <p className="word-chain-empty">Ingresá la primera palabra para comenzar.</p>;
  }

  return (
    <ol className="word-chain">
      {chain.map((entry, index) => (
        <li key={`${entry.word}-${index}`} className="word-chain-item">
          <span className="word-chain-word">{entry.word}</span>
          <span className="word-chain-points">+{entry.points}</span>
        </li>
      ))}
    </ol>
  );
}