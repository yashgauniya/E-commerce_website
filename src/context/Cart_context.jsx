import React, { createContext, useState, useEffect } from 'react'

//  Context create
export const Mycontext = createContext();

function Cart_context({ children }) {

  //  Cart state
  const [cart, setCart] = useState([])

  //  Total price & total quantity states
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalQty, setTotalQty] = useState(0);

  //  FUNCTIONS
  

  // ➕ Add to cart
  function add_to_cart(product) {
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      // agar product already cart me hai to quantity badhao
      const updatedCart = cart.map(item =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      );
      setCart(updatedCart);
    } else {
      // agar product new hai to cart me add karo
      setCart([...cart, { ...product, qty: 1 }]);
    }
  }

  // ➖ Remove from cart
  function remove_from_cart(product) {
    setCart(cart.filter(item => item.id !== product.id));
  }

  // 🔄 Increase quantity
  function increase_qty(id) {
    const updatedCart = cart.map(item =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    );
    setCart(updatedCart);
  }

  // 🔄 Decrease quantity
  function decrease_qty(id) {
    const updatedCart = cart.map(item =>
      item.id === id && item.qty > 1
        ? { ...item, qty: item.qty - 1 }
        : item
    );
    setCart(updatedCart);
  }

  //  Clear cart
  function clear_cart() {
    setCart([]);
  }

  //  Calculate total price and quantity automatically
  useEffect(() => {
    let total = 0;
    let qty = 0;

    cart.forEach(item => {
      total += item.price * item.qty;
      qty += item.qty;
    });

    setTotalPrice(total);
    setTotalQty(qty);
  }, [cart]);

  
  //  CONTEXT PROVIDER RETURN
 
  return (
    <Mycontext.Provider
      value={{
        cart,
        totalPrice,
        totalQty,
        add_to_cart,
        remove_from_cart,
        increase_qty,
        decrease_qty,
        clear_cart,
      }}
    >
      {children}
    </Mycontext.Provider>
  );
}

export default Cart_context;
