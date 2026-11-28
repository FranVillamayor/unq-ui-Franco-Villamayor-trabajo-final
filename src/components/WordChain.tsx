import type { WordEntry } from '../types/game';
import flechaUrl from '../assets/flecha.svg';


interface WordChainProps {
  chain: WordEntry[];
}

export function WordChain({ chain }: WordChainProps) {
  if (chain.length === 0) {
    return <p className="word-chain-empty">Ingresá la primera palabra para comenzar.</p>;
  }

  return (
    <div className="word-chain">
      {chain.map((entry, index) => (
        <div key={`${entry.word}-${index}`} className="word-chain-row">
          
          <div className="word-chain-item">
            <span className="word-chain-word">{entry.word}</span>
            <span className="word-chain-points">+{entry.points}</span>
          </div>

          
          {index < chain.length - 1 && (
            <img 
              src={flechaUrl} 
              alt="flecha" 
              className="chain-arrow"
            />
          )}
          
        </div>
      ))}
    </div>
  );
}