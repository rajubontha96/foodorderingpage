import React, {createContext, useEffect, useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const CartContext = createContext();

export const CartProvider = ({children}) => {
  const [cart, setCart] = useState({});

  // 🔥 Load cart
  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    const data = await AsyncStorage.getItem('cart');
    if (data) setCart(JSON.parse(data));
  };

  // 🔥 Save cart
  useEffect(() => {
    AsyncStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // 🔥 Quantity logic
  const addItem = item => {
    setCart(prev => {
      const updated = {...prev};
      if (updated[item.id]) {
        updated[item.id].qty += 1;
      } else {
        updated[item.id] = {...item, qty: 1};
      }
      return updated;
    });
  };

  const removeItem = item => {
    setCart(prev => {
      const updated = {...prev};
      if (updated[item.id]?.qty > 1) {
        updated[item.id].qty -= 1;
      } else {
        delete updated[item.id];
      }
      return updated;
    });
  };

  const totalCount = Object.values(cart).reduce(
    (sum, item) => sum + item.qty,
    0
  );

  return (
    <CartContext.Provider value={{cart, addItem, removeItem, totalCount}}>
      {children}
    </CartContext.Provider>
  );
};