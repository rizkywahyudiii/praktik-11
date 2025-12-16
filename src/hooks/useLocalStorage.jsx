import { useState } from 'react';

function useLocalStorage(key, initialValue) {
  // Menggunakan "Lazy Initialization" agar logika ini hanya jalan sekali di awal
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      // Jika ada item di storage, parse JSON-nya. Jika tidak, pakai initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setStoredValue = (newValue) => {
    try {
      // 1. Update state React
      setValue(newValue);
      // 2. Update Local Storage browser
      window.localStorage.setItem(key, JSON.stringify(newValue));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [value, setStoredValue];
}

export default useLocalStorage;