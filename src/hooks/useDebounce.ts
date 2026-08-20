import { useState, useEffect } from 'react';

/**
 * Hook para retrasar la actualización de un valor (debounce)
 * Requisito RF-06: Debounce de 300ms en búsqueda
 */
export function useDebounce<T>(value: T, delay = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}
