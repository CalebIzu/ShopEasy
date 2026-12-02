import { useEffect, useState } from "react";

export default function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => {
      setDebounced(value);
    }, delay);

    // A new keystroke cancels the old timer
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}