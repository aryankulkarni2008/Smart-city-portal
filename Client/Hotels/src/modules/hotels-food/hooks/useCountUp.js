import { useState, useEffect } from 'react';

export function useCountUp(target, startWhen = true, duration = 1200) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startWhen) return;
    let frameId;
    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target, startWhen, duration]);

  return count;
}
