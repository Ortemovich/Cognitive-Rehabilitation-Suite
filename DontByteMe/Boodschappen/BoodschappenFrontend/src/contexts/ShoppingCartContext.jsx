import { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const ShoppingCartContext = createContext(null);

const ShoppingCartProvider = (props) => {
  // list of {name, id, amount}
  const [cartItems, setCartItems] = useState([]);

 const addItemToCart = (name, id) => {
    // We zorgen dat de 'name' die we opslaan altijd een voorspelbare key is
    // Als 'name' uit de database komt (bijv. "Toilet papier"), maken we er "toilet_paper" van.
    const nameKey = name.toLowerCase().replace(/\s+/g, '_');

    setCartItems((prev) => {
      const index = prev.findIndex((item) => item.id === id);
      if (index !== -1) {
        return prev.map((cartItem, cartItemIndex) =>
          cartItemIndex === index
            ? { ...cartItem, amount: cartItem.amount + 1 }
            : cartItem
        );
      } else {
        // Sla de key op in plaats van de vertaalde string
        return [...prev, { name: nameKey, id: id, amount: 1 }];
      }
    });
  };

  const removeFromCart = (id) => {
  setCartItems((currItems) => {
    const existingItem = currItems.find((item) => item.id === id);

    if (existingItem.amount === 1) {
      // Verwijder het item volledig uit de lijst
      return currItems.filter((item) => item.id !== id);
    } else {
      // Verminder het aantal met 1
      return currItems.map((item) => {
        if (item.id === id) {
          return { ...item, amount: item.amount - 1 };
        }
        return item;
      });
    }
  });
};

const clearCart = () => {
  setCartItems([]);
  // Als je localStorage gebruikt, doe dan ook:
  // localStorage.removeItem("shopping-cart");
};

  return (
    <ShoppingCartContext.Provider value={{ cartItems, addItemToCart, removeFromCart,clearCart }}>
      {props.children}
    </ShoppingCartContext.Provider>
  );
};

export default ShoppingCartProvider;
