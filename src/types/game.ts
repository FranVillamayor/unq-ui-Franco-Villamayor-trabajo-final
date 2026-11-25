export interface WordEntry {
  word: string;
  points: number;
}

export type ErrorType = 'not_found' | 'already_used' | 'wrong_chain' | 'network';

export type GameStatus = 'idle' | 'playing' | 'finished';

export interface GameState {
  chain: WordEntry[];
  score: number;
  status: GameStatus;
  error: ErrorType | null;
}