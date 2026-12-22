import { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState('store'); // 'store' | 'payment'
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  const addToCart = (shoe) => {
    setOrderConfirmation(null);
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === shoe.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === shoe.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prevCart, { ...shoe, quantity: 1 }];
    });
  };

  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const goToPayment = () => {
    if (cart.length === 0) return;
    setOrderConfirmation(null);
    setPage('payment');
  };

  const goToStore = () => {
    setPage('store');
  };

  const totalCost = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  );

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const value = {
    cart,
    page,
    totalCost,
    totalItems,
    orderConfirmation,
    setOrderConfirmation,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    goToPayment,
    goToStore,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}