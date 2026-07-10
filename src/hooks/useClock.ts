import { useState, useEffect } from 'react';

export const useClock = (format12Hour: boolean = false) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    let animationFrameId: number;
    let lastSecond = new Date().getSeconds();

    const tick = () => {
      const now = new Date();
      if (now.getSeconds() !== lastSecond) {
        lastSecond = now.getSeconds();
        setTime(now);
      }
      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  let hours = time.getHours();
  if (format12Hour) {
    hours = hours % 12 || 12;
  }
  
  const hoursStr = hours.toString().padStart(2, '0');
  const minutesStr = time.getMinutes().toString().padStart(2, '0');
  const secondsStr = time.getSeconds().toString().padStart(2, '0');

  return { hoursStr, minutesStr, secondsStr };
};
