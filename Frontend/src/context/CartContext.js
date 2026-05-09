 
 import React, { createContext, useState, useEffect } from "react";

// Context-ஐ உருவாக்குகிறோம்
export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // முதலில் localStorage-ல் ஏதேனும் டேட்டா இருக்கிறதா என்று பார்த்து ஆரம்பிக்கிறோம்
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("foodieCart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [total, setTotal] = useState(0);

  // Cart மாறும்போதெல்லாம் localStorage மற்றும் Total-ஐ அப்டேட் செய்கிறோம்
  useEffect(() => {
    localStorage.setItem("foodieCart", JSON.stringify(cart));
    
    const newTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotal(newTotal);
  }, [cart]);

  // பொருளைச் சேர்க்க (Add to Cart)
  const addToCart = (product) => {
    console.log("Adding to Cart:", product.name); // செக் பண்ண கன்சோல் மெசேஜ்
    
    setCart((prevCart) => {
      const isExist = prevCart.find((item) => item._id === product._id);
      
      if (isExist) {
        // ஏற்கனவே இருந்தால் Quantity-ஐ மட்டும் கூட்டவும்
        return prevCart.map((item) =>
          item._id === product._id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      // புதிய பொருளாக இருந்தால் quantity 1 என்று சேர்த்துக்கொள்ளவும்
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // அளவைக் குறைக்க (Decrease Quantity)
  const decreaseQty = (id) => {
    setCart((prevCart) => {
      const item = prevCart.find((i) => i._id === id);
      if (item.quantity === 1) {
        return prevCart.filter((i) => i._id !== id);
      } else {
        return prevCart.map((i) =>
          i._id === id ? { ...item, quantity: item.quantity - 1 } : i
        );
      }
    });
  };

  // மொத்தமாக நீக்க (Remove Item)
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item._id !== id));
  };

  // இதையெல்லாம் மற்ற பக்கங்களுக்குப் பகிர்கிறோம்
  return (
    <CartContext.Provider 
      value={{ 
        cart, 
        addToCart, 
        decreaseQty, 
        removeFromCart, 
        total 
      }}
    >
      {children}
    </CartContext.Provider>
  );
};