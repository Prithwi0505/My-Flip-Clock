import React from 'react';
import { FlipDigit } from './FlipDigit';

interface FlipGroupProps {
  value: string;
  cardStyle?: 'solid' | 'translucent';
}

export const FlipGroup: React.FC<FlipGroupProps> = ({ value, cardStyle = 'solid' }) => {
  const digits = value.padStart(2, '0').split('');
  
  return (
    <div className="flex gap-[2px] sm:gap-[4px] items-center">
      <FlipDigit digit={digits[0]} cardStyle={cardStyle} />
      <FlipDigit digit={digits[1]} cardStyle={cardStyle} />
    </div>
  );
};
