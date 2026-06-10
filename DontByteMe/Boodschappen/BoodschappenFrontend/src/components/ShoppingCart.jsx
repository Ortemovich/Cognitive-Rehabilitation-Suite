import React, { useState, useEffect } from "react";
import { useShoppingCart } from "../hooks/useShoppingCart";
import { 
  MdShoppingCart, 
  MdRemoveShoppingCart, 
  MdShoppingCartCheckout // Nieuw uit main
} from "react-icons/md";
import { useNavigate, useLocation } from "react-router-dom";
import Button from "@mui/material/Button";
import { useLanguage } from "../contexts/LanguageContext";

const ShoppingCart = ({ targetList = [], startTime, checkListCount }) => {
  const { t } = useLanguage(); 
  const navigate = useNavigate();
  const { cartItems, removeFromCart } = useShoppingCart();
  const [cartHidden, setCartHidden] = useState(true);

  const location = useLocation();
  const currentDifficulty = location.state?.difficulty || "easy";
  
  // Stats uit beide branches gecombineerd
  const [incorrectAttempts, setIncorrectAttempts] = useState(0);
  const savedPlayer = JSON.parse(localStorage.getItem("player"));
  const currentPlayerId = savedPlayer?.playerId || savedPlayer?.id || 1;

  const handleCheckout = () => {
    // We gebruiken de ID-check uit jouw branch (HEAD) omdat die betrouwbaarder is dan namen
    const allItemsCorrect = targetList.every((listItem) => {
      const inCart = cartItems.find(
        (c) => Number(c.id) === Number(listItem.productId || listItem.id)
      );
      return inCart && inCart.amount === listItem.quantity;
    });

    const noExtraItems = cartItems.length === targetList.length;

    if (allItemsCorrect && noExtraItems) {
      const endTime = Date.now();
      const duration = startTime ? Math.floor((endTime - startTime) / 1000) : 0;
      
      alert(t('alert_success'));

      navigate("/checkout", {
        state: {
          statsFromCart: {
            incorrectCheckoutAttempts: incorrectAttempts,
            checkListAmount: checkListCount,
            durationInSeconds: duration,
            difficulty: currentDifficulty,
            playerId: currentPlayerId
          },
        },
      });
    } else {
      setIncorrectAttempts((prev) => prev + 1);
      alert(t('alert_error_cart'));
    }
  };

  // Keyboard listeners (gecombineerd)
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "j" || event.key === "J") {
        event.preventDefault();
        setCartHidden((prev) => !prev);
      }
      if (event.key === "k" || event.key === "K") {
        event.preventDefault();
        handleCheckout();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleCheckout, cartHidden]); // Added dependencies for safety

  return (
    <div>
      {/* Kar icoon hint */}
      <div className="list-icon-info" style={{ left: 20, right: "auto" }}>
        <span className="key-hint">J</span>
        <span>{t('cart_title')}</span>
        {cartHidden ? (
          <MdShoppingCart size={18} style={{ marginLeft: 8 }} />
        ) : (
          <MdRemoveShoppingCart size={18} style={{ marginLeft: 8 }} />
        )}
      </div>

      {/* Checkout icoon hint (Nieuw uit main) */}
      <div className="list-icon-info" style={{ left: 20, right: "auto", top: 70 }}>
        <span className="key-hint">K</span>
        <span>{t('btn_checkout')}</span>
        <MdShoppingCartCheckout size={18} style={{ marginLeft: 8 }} />
      </div>

      {!cartHidden && (
        <div
          className="shopping-list-modal"
          onMouseDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          style={{ left: 20, right: "auto" }}
        >
          <h3>{t('cart_title')}</h3>
          <ul>
            {cartItems.map((item) => {
              const rawValue = item.nameKey || item.name || "";
              const translationKey = rawValue.toLowerCase().trim().replace(/\s+/g, '_');

              return (
                <li key={item.id}>
                  {item.amount}x {t(translationKey)} 
                  <button 
                    onClick={() => removeFromCart(item.id)} 
                    style={{ color: "red", border: "none", background: "none", cursor: "pointer", fontWeight: "bold", marginLeft: "10px" }}
                  >
                    X
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="list-footer">
            <Button variant="contained" onClick={handleCheckout}>
              {t('btn_checkout')}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShoppingCart;