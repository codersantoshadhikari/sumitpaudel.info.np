"use client";

import { useEffect, useState } from "react";

/** Types and deletes each role in turn, exactly like the original script. */
export default function Typewriter({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0] ?? "");

  useEffect(() => {
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const loop = () => {
      const word = words[wordIndex];
      if (!deleting) {
        charIndex++;
        setText(word.slice(0, charIndex));
        if (charIndex === word.length) {
          deleting = true;
          timer = setTimeout(loop, 1700);
          return;
        }
        timer = setTimeout(loop, 85);
      } else {
        charIndex--;
        setText(word.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          timer = setTimeout(loop, 350);
          return;
        }
        timer = setTimeout(loop, 42);
      }
    };

    timer = setTimeout(loop, 900);
    return () => clearTimeout(timer);
  }, [words]);

  return <span id="role">{text}</span>;
}
