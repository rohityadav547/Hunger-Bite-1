import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../contexts/CartContext';

export default function Cart() {
  const { cartItems, updateQuantity, removeItem, total } = useContext(CartContext);

  if (cartItems.length === 0) {
    return (
      <div>
        <h2 className="section-title">Your Cart is Empty</h2>
        <p className="alert">Add dishes from the home page to build your order.</p>
        <Link to="/" className="button">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h2 className="section-title">Your Cart</h2>
      <div className="cart-summary">
        {cartItems.map((item) => (
          <div key={item._id} className="cart-row">
            <span>{item.name}</span>
            <div className="qty-controls">
              <button onClick={() => updateQuantity(item._id, -1)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item._id, 1)}>+</button>
            </div>
            <div>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
              <button
                className="button-secondary"
                style={{ marginLeft: '12px' }}
                onClick={() => removeItem(item._id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
        <div style={{ marginTop: '20px', textAlign: 'right' }}>
          <h3>Total: ${total.toFixed(2)}</h3>
          <Link to="/checkout" className="button">
            Go to Payment
          </Link>
        </div>
      </div>
    </div>
  );
}
