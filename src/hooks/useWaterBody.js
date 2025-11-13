import { useState, useEffect } from 'react';
import { calculateBoundsArea } from '../utils/geo';

export const useWaterBody = () => {
  const [selectedBody, setSelectedBody] = useState(null);
  const [waterData, setWaterData] = useState({});

  useEffect(() => {
    if (selectedBody) {
      const area = calculateBoundsArea(selectedBody.bounds);
      setWaterData({
        area,
        coordinates: selectedBody.coordinates,
        bounds: selectedBody.bounds
      });
    }
  }, [selectedBody]);

  return {
    selectedBody,
    setSelectedBody,
    waterData
  };
};

