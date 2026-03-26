import { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addItem = (item, quantity) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((product) => product.id === item.id);

      if (existingItem) {
        return currentCart.map((product) =>
          product.id === item.id
            ? {
                ...product,
                quantity: Math.min(product.quantity + quantity, item.stock),
              }
            : product,
        );
      }

      return [...currentCart, { ...item, quantity }];
    });
  };

  const removeItem = (itemId) => {
    setCart((currentCart) => currentCart.filter((product) => product.id !== itemId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const isInCart = (itemId) => cart.some((product) => product.id === itemId);

  const getItemQuantity = (itemId) => {
    const item = cart.find((product) => product.id === itemId);
    return item ? item.quantity : 0;
  };

  const totalQuantity = useMemo(
    () => cart.reduce((accumulator, product) => accumulator + product.quantity, 0),
    [cart],
  );

  const totalPrice = useMemo(
    () => cart.reduce((accumulator, product) => accumulator + product.price * product.quantity, 0),
    [cart],
  );

  const value = {
    cart,
    addItem,
    removeItem,
    clearCart,
    isInCart,
    getItemQuantity,
    totalQuantity,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
