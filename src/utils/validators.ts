import type { WordEntry } from '../types/game';

export function normalizeWord(word: string): string {
  return word.trim().toLowerCase();
}


//Verifica si la palabra ya fue usada en la cadena
export function isAlreadyUsed(word: string, chain: WordEntry[]): boolean {
  const normalized = normalizeWord(word);
  return chain.some((entry) => normalizeWord(entry.word) === normalized);
}

/**
 * - Si la cadena está vacía, cualquier palabra es válida (primera palabra).
 * - Si no, debe empezar con la última letra de la última palabra.
 */
export function respectsChain(word: string, chain: WordEntry[]): boolean {
  if (chain.length === 0) return true;

  const normalized = normalizeWord(word);
  const lastWord = normalizeWord(chain[chain.length - 1].word);
  const lastLetter = lastWord.slice(-1);

  return normalized.startsWith(lastLetter);
}


//Calcula el puntaje de una palabra: 1 punto por letra.
export function calculatePoints(word: string): number {
  return normalizeWord(word).length;
}


//Devuelve el primer error de validación local, o null si pasa todas.
export function getLocalValidationError(
  word: string,
  chain: WordEntry[],
): 'already_used' | 'wrong_chain' | null {
  if (isAlreadyUsed(word, chain)) return 'already_used';
  if (!respectsChain(word, chain)) return 'wrong_chain';
  return null;
}