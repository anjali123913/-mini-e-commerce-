import React from 'react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (e) => {
    const quantity = parseInt(e.target.value);
    if (quantity > 0) {
      updateQuantity(item.product.id, quantity);
    }
  };

  const handleRemove = () => {
    if (window.confirm('Remove item from cart?')) {
      removeFromCart(item.product.id);
    }
  };

  return (
    <div className="cart-item">
      <img src={item.product.image} alt={item.product.name} className="cart-item-image" />
      <div className="cart-item-details">
        <h4>{item.product.name}</h4>
        <p>${item.product.price.toFixed(2)} each</p>
        <div className="quantity-controls">
          <label>
            Qty:
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={handleQuantityChange}
              className="quantity-input"
            />
          </label>
          <button onClick={handleRemove} className="remove-btn">
            Remove
          </button>
        </div>
      </div>
      <div className="cart-item-total">
        ${(item.product.price * item.quantity).toFixed(2)}
      </div>
    </div>
  );
};

export default CartItem;