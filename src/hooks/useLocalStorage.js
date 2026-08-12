import { useState, useEffect } from "react";

/**
 * useLocalStorage
 * Works exactly like useState, but automatically syncs the value
 * to localStorage so it survives a page refresh.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage unavailable — fail silently
    }
  }, [key, value]);

  return [value, setValue];
}
