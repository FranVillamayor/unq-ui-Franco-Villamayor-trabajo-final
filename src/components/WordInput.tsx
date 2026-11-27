import { useState, useRef, useEffect, type FormEvent } from 'react';

interface WordInputProps {
  onSubmit: (word: string) => Promise<boolean>;
  disabled: boolean;
  isLoading: boolean;
  nextLetter: string | null;
}

export function WordInput({ onSubmit, disabled, isLoading, nextLetter }: WordInputProps) {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);


  useEffect(() => {
    if (!isLoading && !disabled) {
      inputRef.current?.focus();
    }
  }, [isLoading, disabled]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;

    setValue(''); 
    await onSubmit(trimmed);
  };

  const isDisabled = disabled || isLoading;


  const getPlaceholder = () => {
    if(isDisabled) return ;
    if(!nextLetter) return 'Ingresa la primera palabra...';
    return `Escribi una palabra que empiece con "${nextLetter}"...`
  };

  return (
    <form onSubmit={handleSubmit} className="word-input">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={getPlaceholder()}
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