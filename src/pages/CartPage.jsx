import React from 'react';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const { cart, loading, getCartTotal, getCartCount } = useCart();

  if (loading) {
    return <div className="loading">Loading cart...</div>;
  }

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your cart is empty</h2>
        <Link to="/" className="continue-shopping">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <header className="header">
        <h1>Nakh Jewels - Shopping Cart</h1>
        <Link to="/" className="back-to-shop">
          ← Continue Shopping
        </Link>
      </header>
      
      <div className="cart-container">
        <div className="cart-items">
          {cart.map(item => (
            <CartItem key={item.product.id} item={item} />
          ))}
        </div>
        
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Items ({getCartCount()}):</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
          <button className="checkout-btn">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;