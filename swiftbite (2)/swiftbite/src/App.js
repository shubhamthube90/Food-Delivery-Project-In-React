import React, { useState } from "react";
import TopNavbar from "./components/TopNavbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CartModal from "./components/CartModal";
import CheckoutModal from "./components/CheckoutModal";
import useLocalStorage from "./hooks/useLocalStorage";
import { Routes, Route, useNavigate } from "react-router-dom";

function App() {
  const [cart, setCart] = useLocalStorage("fe_cart_v1", []);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderSummary, setOrderSummary] = useState(null);
  const navigate = useNavigate();

  const cartCount = cart.reduce((s, it) => s + it.qty, 0);

  const addToCart = (prod) => {
    setCart(prev => {
      const ex = prev.find(p => p.id === prod.id);
      if (ex) return prev.map(p => p.id === prod.id ? { ...p, qty: p.qty + 1 } : p);
      return [...prev, { ...prod, qty: 1 }];
    });
  };

  const inc = (id) => setCart(prev => prev.map(p => p.id === id ? { ...p, qty: p.qty + 1 } : p));
  const dec = (id) => setCart(prev => prev.map(p => p.id === id ? { ...p, qty: Math.max(1, p.qty - 1) } : p));
  const removeItem = (id) => setCart(prev => prev.filter(p => p.id !== id));
  const clearCart = () => setCart([]);

  const handleCheckoutOpen = (summary) => {
    setOrderSummary(summary);
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const handlePaymentSuccess = ({ orderId, name }) => {
    // show a quick success screen/page then clear cart
    alert(`Order ${orderId} placed! Thank you ${name}.`);
    clearCart();
    setCheckoutOpen(false);
    navigate("/");
  };

  return (
    <>
      <TopNavbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu onAdd={addToCart} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/offers" element={<div className="container mt-5"><h2>Offers</h2><p>Special student offers coming soon!</p></div>} />
      </Routes>

      <CartModal
        show={cartOpen}
        onHide={() => setCartOpen(false)}
        cart={cart}
        onInc={inc}
        onDec={dec}
        onRemove={removeItem}
        onCheckout={handleCheckoutOpen}
      />

      <CheckoutModal
        show={checkoutOpen}
        onHide={() => setCheckoutOpen(false)}
        orderSummary={orderSummary}
        onSuccess={handlePaymentSuccess}
      />

    
    </>
  );
}

export default App;
