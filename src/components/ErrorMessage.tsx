import type { ErrorType } from '../types/game';

interface ErrorMessageProps {
  error: ErrorType | null;
  rejectedWord?: string | null;
}

const MESSAGES: Record<ErrorType, string> = {
  not_found: 'La palabra no existe.',
  already_used: 'Esa palabra ya fue utilizada en esta partida.',
  wrong_chain: 'La palabra no respeta la cadena de palabras.',
  network: 'No se pudo validar la palabra. Revisá tu conexión e intentá de nuevo.',
};

export function ErrorMessage({ error, rejectedWord }: ErrorMessageProps) {
  if (!error) return null;

  return (
    <div role="alert" className="error-message">
      {rejectedWord && <strong>«{rejectedWord}»: </strong>}
      {MESSAGES[error]}
    </div>
  );
}