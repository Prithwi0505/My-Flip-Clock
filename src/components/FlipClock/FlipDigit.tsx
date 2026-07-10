import React, { useState, useEffect, useRef } from 'react';

interface FlipDigitProps {
  digit: string;
  cardStyle?: 'solid' | 'translucent';
}

export const FlipDigit: React.FC<FlipDigitProps> = ({ digit, cardStyle = 'solid' }) => {
  const [currentValue, setCurrentValue] = useState(digit);
  const [nextValue, setNextValue] = useState(digit);
  const [isFlipping, setIsFlipping] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (digit !== currentValue && digit !== nextValue) {
      setNextValue(digit);
      setIsFlipping(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => {
        setCurrentValue(digit);
        setIsFlipping(false);
      }, 600);
    }
  }, [digit, currentValue, nextValue]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div className={`flip-clock-digit-container style-${cardStyle}`}>
      {/* Static Top */}
      <div className="flip-card-half flip-card-top">
        <span className="text-content">{nextValue}</span>
      </div>
      
      {/* Static Bottom */}
      <div className="flip-card-half flip-card-bottom">
        <span className="text-content">{currentValue}</span>
      </div>
      
      {/* Flipping Top */}
      {isFlipping && (
        <div 
          className={`flip-card-half flip-card-top z-10 backface-hidden animate-flip-top`}
        >
          <span className="text-content">{currentValue}</span>
        </div>
      )}

      {/* Flipping Bottom */}
      {isFlipping && (
        <div 
          className={`flip-card-half flip-card-bottom z-10 backface-hidden animate-flip-bottom`}
          style={{ transform: 'rotateX(90deg)' }}
        >
          <span className="text-content">{nextValue}</span>
        </div>
      )}

      {/* Middle hinge line */}
      <div className="flip-divider" />
    </div>
  );
};
