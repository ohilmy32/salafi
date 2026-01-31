import React, { useState, useEffect } from 'react';

const TypingText = () => {
  const words = ["sincerity", "family", "deen", "balance", "cats", "nature", "prayer"];
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(words[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    const typeEffect = () => {
      const currentWord = words[wordIndex];

      if (isDeleting) {
        setText(currentWord.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else {
        setText(currentWord.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }

      let typeSpeed = 150;

      if (isDeleting) {
        typeSpeed = 100;
      }

      if (!isDeleting && charIndex === currentWord.length) {
        setIsDeleting(true);
        typeSpeed = 2000;
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setWordIndex((wordIndex + 1) % words.length);
        typeSpeed = 500;
      }

      return typeSpeed;
    };

    const timer = setTimeout(() => {
      const speed = typeEffect();
      clearTimeout(timer);
    }, isDeleting ? 100 : (!isDeleting && charIndex === words[wordIndex].length ? 2000 : 150));

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, wordIndex, words]);

  return (
    <span className="typing-text" style={{
      color: 'var(--text-primary)',
      position: 'relative'
    }}>
      {text}
      <span className="caret" style={{
        display: 'inline-block',
        width: '3px',
        height: '1em',
        backgroundColor: 'var(--caret-color)',
        verticalAlign: 'middle',
        marginLeft: '4px',
        marginBottom: '8px',
        animation: 'blink 1.2s infinite',
        borderRadius: '2px'
      }}></span>
    </span>
  );
};

export default TypingText;
