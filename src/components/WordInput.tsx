import { useState, type FormEvent } from 'react';

interface WordInputProps {
  onSubmit: (word: string) => Promise<boolean>;
  disabled: boolean;
  isLoading: boolean;
}

export function WordInput({ onSubmit, disabled, isLoading }: WordInputProps) {
  const [value, setValue] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;

    const accepted = await onSubmit(trimmed);
    if (accepted) setValue('');
  };

  const isDisabled = disabled || isLoading;

  return (
    <form onSubmit={handleSubmit} className="word-input">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={isDisabled ? 'Partida finalizada' : 'Ingresá una palabra...'}
        disabled={isDisabled}
        autoFocus
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        aria-label="Ingresar palabra"
      />
      <button type="submit" disabled={isDisabled || !value.trim()}>
        {isLoading ? 'Validando...' : 'Enviar'}
      </button>
    </form>
  );
}