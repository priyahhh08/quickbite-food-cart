import React, { useState } from 'react';
import { MENU_ITEMS } from './data';
import MenuList from './components/MenuList';
import CartSummary from './components/CartSummary';

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    const existingItem = cart.find(cartItem => cartItem.id === id);
    if (existingItem.quantity === 1) {
      setCart(cart.filter(cartItem => cartItem.id !== id));
    } else {
      setCart(cart.map(cartItem => 
        cartItem.id === id ? { ...cartItem, quantity: cartItem.quantity - 1 } : cartItem
      ));
    }
  };

  return (
    <div style={styles.appContainer}>
      <header style={styles.header}>
        <h1>🍔 QuickBite App</h1>
      </header>
      
      <div style={styles.layoutGrid}>
        <MenuList items={MENU_ITEMS} onAdd={addToCart} />
        <CartSummary cartItems={cart} onAdd={addToCart} onRemove={removeFromCart} />
      </div>
    </div>
  );
}

const styles = {
  appContainer: { fontFamily: 'Arial, sans-serif', backgroundColor: '#f8f9fa', minHeight: '100vh' },
  header: { backgroundColor: '#333', color: '#fff', padding: '15px 30px', textAlign: 'center' },
  layoutGrid: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '25px', padding: '25px', maxWidth: '1100px', margin: '0 auto' }
};