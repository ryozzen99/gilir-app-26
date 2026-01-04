import { useState, useEffect } from "react";

const TTL_MINUTES = 30;

export const useLocalStorageWithExpiry = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (!item) return initialValue;

      const parsed = JSON.parse(item);
      const now = new Date().getTime();

      // Check if data has expired (30 minutes)
      if (parsed.expiry && now > parsed.expiry) {
        window.localStorage.removeItem(key);
        return initialValue;
      }

      return parsed.value;
    } catch (error) {
      console.error("Error reading from localStorage:", error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      const now = new Date().getTime();
      const expiry = now + TTL_MINUTES * 60 * 1000; // 30 minutes from now

      const item = {
        value,
        expiry,
      };

      window.localStorage.setItem(key, JSON.stringify(item));
    } catch (error) {
      console.error("Error writing to localStorage:", error);
    }
  }, [key, value]);

  return [value, setValue];
};
