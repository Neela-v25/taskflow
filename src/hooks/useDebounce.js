import { useRef } from "react";

export function useDebounce(callback, delay = 500) {
  const timeoutRef = useRef(null);

  const debouncedFn = (...args) => {
    clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      callback(...args);
    }, delay);
  };

  return debouncedFn;
}