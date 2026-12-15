import { useEffect, useState } from 'react';

export function useTypingEffect(phrases, typingSpeed = 65, deletingSpeed = 36, pauseMs = 1700) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState(phrases[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!phrases || phrases.length === 0) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setText(phrases[0]);
      return;
    }

    const currentPhrase = phrases[phraseIndex % phrases.length];

    let timer;
    if (!isDeleting && text === currentPhrase) {
      timer = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    } else {
      const nextLength = text.length + (isDeleting ? -1 : 1);
      timer = setTimeout(
        () => setText(currentPhrase.slice(0, nextLength)),
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timer);
  }, [phrases, phraseIndex, text, isDeleting, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}
