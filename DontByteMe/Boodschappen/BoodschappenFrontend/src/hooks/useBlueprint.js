import { useState, useEffect } from 'react';

export default function useBlueprint() {
  const [isBlueprintVisible, setIsBlueprintVisible] = useState(false);
  const TARGET_KEY = 'm'; 

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === TARGET_KEY || event.key === TARGET_KEY.toUpperCase()) {
        event.preventDefault(); 
        setIsBlueprintVisible(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []); 

  return isBlueprintVisible;
}