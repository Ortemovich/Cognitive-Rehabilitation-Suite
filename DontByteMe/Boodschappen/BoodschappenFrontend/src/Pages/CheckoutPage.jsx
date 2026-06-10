import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Cash from "../components/Cash";
import Button from "@mui/material/Button";
import { useShoppingCart } from "../hooks/useShoppingCart";
import { useLanguage } from "../contexts/LanguageContext";

const CheckoutPage = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { cartItems, clearCart } = useShoppingCart();
  const location = useLocation();
  
  const statsFromCart = location.state?.statsFromCart || {
    incorrectCheckoutAttempts: 0,
    checkListAmount: 0,
    durationInSeconds: 0,
    difficulty: "easy"
  };
  
  const [incorrectPayment, setIncorrectPayment] = useState(0);
  const [price, setPrice] = useState(0);
  const [availableWallet, setAvailableWallet] = useState({}); 
  const [selectedCounts, setSelectedCounts] = useState({});

  const valueToKey = (val) => {
    if (val < 1) return `cent${Math.round(val * 100)}`;
    return `euro${val}`;
  };

  const keyToValue = (key) => {
    if (key.startsWith("cent")) return parseFloat(key.replace("cent", "")) / 100;
    return parseFloat(key.replace("euro", ""));
  };

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const API_URL = `${API_BASE_URL}/Payment/GetCheckoutDetails`;

  useEffect(() => {
    const fetchDetails = async () => {
      if (cartItems.length === 0) return;
      try {
        const payload = cartItems.map(item => ({ Id: item.id }));
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await response.json();
        
        setPrice(data.totaalPrijs);

        const grouped = data.wallet.reduce((acc, val) => {
          const key = valueToKey(val);
          acc[key] = (acc[key] || 0) + 1;
          return acc;
        }, {});
        setAvailableWallet(grouped);
      } catch (err) {
        console.error("Fout bij ophalen:", err);
      }
    };
    fetchDetails();
  }, [cartItems]);

  const handleUpdate = (key, change) => {
    const current = selectedCounts[key] || 0;
    const max = availableWallet[key] || 0;
    const next = current + change;

    if (next >= 0 && next <= max) {
      setSelectedCounts({ ...selectedCounts, [key]: next });
    }
  };

  const saveScoreToDatabase = async (incorrectPaymentCount) => {
    const savedPlayer = JSON.parse(localStorage.getItem('player'));
    const currentPlayerId = savedPlayer?.playerId || savedPlayer?.id || 1;
    const SAVE_URL = `${API_BASE_URL}/score/save`;
    
    const finalScoreData = {
      PlayerId: currentPlayerId,
      IncorrectCheckoutAttempts: statsFromCart?.incorrectCheckoutAttempts || 0,
      IncorrectPaymentAttempts: incorrectPaymentCount,
      CheckListAmount: statsFromCart?.checkListAmount || 0,
      DurationInSeconds: statsFromCart?.durationInSeconds || 0,
      Difficulty: statsFromCart?.difficulty || "easy"
    };

    try {
      await fetch(SAVE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalScoreData)
      });
    } catch (err) {
      console.error("Score opslaan mislukt:", err);
    }
  };

  const handleConfirm = async () => {
    const totalInput = Object.entries(selectedCounts).reduce((sum, [key, count]) => {
      return sum + (keyToValue(key) * count);
    }, 0);

    if (totalInput >= price - 0.001) {
      const wisselgeld = totalInput - price;
      
      if (wisselgeld > 0) {
        alert(`${t('change_return')} €${wisselgeld.toFixed(2)}`);
      } else {
        alert(t('exact_change'));
      }
      
      await saveScoreToDatabase(incorrectPayment);
      clearCart();
      navigate("/");
    } else {
      setIncorrectPayment(prev => prev + 1);
      alert(t('not_enough_money'));
    }
  };

  return (
    <div style={{ padding: "40px", textAlign: "center", minHeight: "100vh", backgroundColor: "#fff" }}>
      <h1>{t('checkout_title')}</h1>
      
      <div style={{ background: "#f8f9fa", padding: "20px", borderRadius: "15px", display: "inline-block", border: "2px solid #dee2e6" }}>
        <h2 style={{ color: "#d32f2f", margin: 0, fontSize: "2rem" }}>
          {t('to_pay')}: €{price.toFixed(2)}
        </h2>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", marginTop: "30px", gap: "20px" }}>
        {Object.keys(availableWallet).map((key) => (
          <Cash
            key={key}
            src={key}
            count={selectedCounts[key] || 0}
            max={availableWallet[key]}
            onAdd={() => handleUpdate(key, 1)}
            onRemove={() => handleUpdate(key, -1)}
          />
        ))}
      </div>

      <div style={{ marginTop: "40px", borderTop: "1px solid #eee", paddingTop: "20px" }}>
        <Button 
          variant="contained" 
          color="success" 
          size="large" 
          onClick={handleConfirm}
          style={{ padding: "15px 40px", fontSize: "1.2rem" }}
        >
          {t('pay_now')}
        </Button>
      </div>
    </div>
  );
};

export default CheckoutPage;