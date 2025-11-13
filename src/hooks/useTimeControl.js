import { useState, useEffect } from 'react';
import { NASA_GIBS_CONFIG } from '../constants/nasa';

export const useTimeControl = () => {
  const [currentDate, setCurrentDate] = useState(new Date('2020-06-01'));
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentDate(prev => {
        const next = new Date(prev);
        next.setMonth(next.getMonth() + 1);
        
        const endDate = new Date(NASA_GIBS_CONFIG.dateRange.end);
        if (next > endDate) {
          setIsPlaying(false);
          return new Date(NASA_GIBS_CONFIG.dateRange.start);
        }
        
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  return {
    currentDate,
    setCurrentDate,
    isPlaying,
    setIsPlaying
  };
};

