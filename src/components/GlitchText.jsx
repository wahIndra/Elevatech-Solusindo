import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const GlitchText = ({ text, delay = 0, as = 'span', className = '' }) => {
  const [isGlitching, setIsGlitching] = useState(false);
  const [displayText, setDisplayText] = useState(text);
  
  const chars = '!<>-_\\\\/[]{}—=+*^?#_';

  useEffect(() => {
    // Initial reveal animation
    let timeoutId = setTimeout(() => {
      let iteration = 0;
      let interval = setInterval(() => {
        setDisplayText((prev) =>
          prev
            .split('')
            .map((letter, index) => {
              if (index < iteration) {
                return text[index];
              }
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('')
        );

        if (iteration >= text.length) {
          clearInterval(interval);
          setDisplayText(text);
        }

        iteration += 1 / 3;
      }, 30);

      return () => clearInterval(interval);
    }, delay * 1000);

    return () => clearTimeout(timeoutId);
  }, [text, delay]);

  useEffect(() => {
    // Random glitch occurrences
    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.95) {
        setIsGlitching(true);
        
        let iteration = 0;
        let activeInterval = setInterval(() => {
          setDisplayText((prev) =>
            prev
              .split('')
              .map((letter, index) => {
                if (letter === ' ') return ' ';
                if (Math.random() > 0.8) {
                  return chars[Math.floor(Math.random() * chars.length)];
                }
                return text[index];
              })
              .join('')
          );

          if (iteration >= 5) {
            clearInterval(activeInterval);
            setDisplayText(text);
            setIsGlitching(false);
          }
          iteration += 1;
        }, 50);
      }
    }, 2000);

    return () => clearInterval(glitchInterval);
  }, [text]);

  const Component = motion[as] || motion.span;

  return (
    <Component
      className={`glitch-text ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay }}
    >
      {displayText}
    </Component>
  );
};

export default GlitchText;
