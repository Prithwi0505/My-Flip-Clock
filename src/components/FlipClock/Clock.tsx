import React from 'react';
import { FlipGroup } from './FlipGroup';
import { useClock } from '../../hooks/useClock';

interface ClockProps {
  format12Hour?: boolean;
  showSeconds?: boolean;
  cardStyle?: 'solid' | 'translucent';
}

export const Clock: React.FC<ClockProps> = ({ format12Hour = false, showSeconds = true, cardStyle = 'solid' }) => {
  const { hoursStr, minutesStr, secondsStr } = useClock(format12Hour);

  return (
    <div className="flex items-center gap-2 sm:gap-6 z-10 relative">
      <FlipGroup value={hoursStr} cardStyle={cardStyle} />
      <div className="text-white text-5xl sm:text-7xl font-bold pb-4 flex flex-col gap-4 sm:gap-5">
        <div className="w-2 h-2 sm:w-4 sm:h-4 bg-white rounded-full"></div>
        <div className="w-2 h-2 sm:w-4 sm:h-4 bg-white rounded-full"></div>
      </div>
      <FlipGroup value={minutesStr} cardStyle={cardStyle} />
      {showSeconds && (
        <>
          <div className="text-white text-5xl sm:text-7xl font-bold pb-4 flex flex-col gap-4 sm:gap-5">
            <div className="w-2 h-2 sm:w-4 sm:h-4 bg-white rounded-full"></div>
            <div className="w-2 h-2 sm:w-4 sm:h-4 bg-white rounded-full"></div>
          </div>
          <FlipGroup value={secondsStr} cardStyle={cardStyle} />
        </>
      )}
    </div>
  );
};
