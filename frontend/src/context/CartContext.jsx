import { createContext, useRef, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('foodDashCart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('foodDashCart', JSON.stringify(cartItems));
  }, [cartItems]);

  const confirmShownRef = useRef(false);

  const addToCart = (item) => {

    if (
      cartItems.length > 0 &&
      cartItems[0].restaurantId !== item.restaurantId
    ) {
      if (confirmShownRef.current) return;

      confirmShownRef.current = true;
      const shouldClear = window.confirm(
        "You have items from another restaurant. Clear cart to add this?"
      );
      confirmShownRef.current = false;

      if (!shouldClear) return;

      // user ne OK kiya → cart clear + new item
      setCartItems([{ ...item, quantity: 1 }]);
      return;
    }

    // ⬇️ NORMAL LOGIC SAME AS BEFORE
    setCartItems(prev => {
      const existingItem = prev.find(i => i._id === item._id);

      if (existingItem) {
        return prev.map(i =>
          i._id === item._id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id, action) => {
    setCartItems(prev =>
      prev.map(item => {
        if (item._id === id) {
          const newQty =
            action === 'inc'
              ? item.quantity + 1
              : item.quantity - 1;
          return { ...item, quantity: newQty > 0 ? newQty : 1 };
        }
        return item;
      })
    );
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item._id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('foodDashCart');
  };

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
