import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext"; // Importeer de hook

export default function ShoppingList({ onListLoaded, onCheckCountChange, onTimerFinished }) {
  const { t } = useLanguage(); // Initialiseer vertaling
  const [isListVisible, setIsListVisible] = useState(true);
  const [shoppingList, setShoppingList] = useState([]);
  const [checkCount, setCheckCount] = useState(0);

  const location = useLocation();
  const difficulty = location.state?.difficulty || 'easy';

  // L key logica
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "l" || event.key === "L") {
        event.preventDefault();
        setIsListVisible((prev) => {
          const nextState = !prev;
          if (nextState === true) {
            setCheckCount((prevCount) => {
              const newCount = prevCount + 1;
              if (onCheckCountChange) onCheckCountChange(newCount);
              return newCount;
            });
          }
          return nextState;
        });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onCheckCountChange]);

  useEffect(() => {
    let timer;
    if (isListVisible) {
      timer = setTimeout(() => {
        setIsListVisible(false);
      }, 8000);
    }
    return () => { if (timer) clearTimeout(timer); };
  }, [isListVisible]);

  useEffect(() => {
    const fetchShoppingList = async () => {
      let listCount = 3;
      let maxQuantity = 1;

      if (difficulty === 'medium') {
        listCount = 4;
        maxQuantity = 3;
      } else if (difficulty === 'hard') {
        listCount = 6;
        maxQuantity = 5;
      }

      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
      const API_URL = `${API_BASE_URL}/shoppinglist/generate/${listCount}/${maxQuantity}`;
      
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const data = await response.json();
        
        const listItems = data.map((apiListItem) => ({
          id: apiListItem.product.id,
          // Belangrijk: we bewaren de originele naam voor de logica, 
          // maar we gaan hem vertalen in de render
          name: apiListItem.product.productName,
          quantity: apiListItem.quantity,
        }));

        setShoppingList(listItems);
        if (onListLoaded) {
          setTimeout(() => onListLoaded(listItems), 100); 
        }
      } catch (error) {
        console.error("Fout bij het ophalen van de lijst:", error);
      }
    };

    fetchShoppingList();
  }, [difficulty]);

  // Helper functie om de database-naam om te zetten naar een vertaal-key
  // Voorbeeld: "Toilet papier" wordt "toilet_paper"
  const getTranslationKey = (name) => {
    return name.toLowerCase().replace(/\s+/g, '_');
  };

  return (
    <div className="ui-container">
      {!isListVisible && (
        <div className="list-icon-info">
          <span className="key-hint">L</span> {t('shopping_list_title')} 📝
        </div>
      )}
      
      {isListVisible && shoppingList.length > 0 && (
        <div className="shopping-list-modal">
          <h3>{t('shopping_list_title')}</h3>
          <ul>
            {shoppingList.map((item) => (
              <li key={item.id}>
                {item.quantity}x {t(getTranslationKey(item.name))}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}