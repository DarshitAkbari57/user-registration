import { useRef, useState, useCallback } from 'react';

export default function useOtpInput(length = 6) {
  const [digits, setDigits] = useState(Array(length).fill(''));
  const refs = useRef([]);

  const setRef = (i) => (el) => { refs.current[i] = el; };

  const focusIndex = (i) => {
    const el = refs.current[i];
    if (el) el.focus();
  };

  const onChange = useCallback((i, value) => {
    const cleaned = value.replace(/\D/g, '');
    setDigits((prev) => {
      const next = [...prev];
      if (cleaned.length === 0) {
        next[i] = '';
      } else if (cleaned.length === 1) {
        next[i] = cleaned;
        if (i < length - 1) setTimeout(() => focusIndex(i + 1), 0);
      } else {
        // Handle paste-like multi-digit input
        const chars = cleaned.split('');
        for (let k = 0; k < chars.length && i + k < length; k++) {
          next[i + k] = chars[k];
        }
        const nextIdx = Math.min(i + chars.length, length - 1);
        setTimeout(() => focusIndex(nextIdx), 0);
      }
      return next;
    });
  }, [length]);

  const onKeyDown = useCallback((i, e) => {
    if (e.key === 'Backspace') {
      if (digits[i]) {
        setDigits((prev) => {
          const next = [...prev];
          next[i] = '';
          return next;
        });
      } else if (i > 0) {
        focusIndex(i - 1);
        setDigits((prev) => {
          const next = [...prev];
          next[i - 1] = '';
          return next;
        });
      }
    } else if (e.key === 'ArrowLeft' && i > 0) {
      focusIndex(i - 1);
    } else if (e.key === 'ArrowRight' && i < length - 1) {
      focusIndex(i + 1);
    }
  }, [digits, length]);

  const onPaste = useCallback((e) => {
    const data = (e.clipboardData || window.clipboardData).getData('text');
    const cleaned = data.replace(/\D/g, '').slice(0, length);
    if (!cleaned) return;
    e.preventDefault();
    const next = Array(length).fill('');
    for (let i = 0; i < cleaned.length; i++) next[i] = cleaned[i];
    setDigits(next);
    setTimeout(() => focusIndex(Math.min(cleaned.length, length - 1)), 0);
  }, [length]);

  const reset = useCallback(() => setDigits(Array(length).fill('')), [length]);

  const value = digits.join('');
  const isComplete = value.length === length;

  return { digits, setRef, onChange, onKeyDown, onPaste, value, isComplete, reset };
}
