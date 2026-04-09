import React, { useContext, useState } from 'react';
import { CartContext } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { cartItems, total, clearCart } = useContext(CartContext);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handlePayment = async () => {
    if (cartItems.length === 0) {
      setMessage('Please add some dishes to your cart before paying.');
      return;
    }
    if (!email) {
      setMessage('Enter your email to continue.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cartItems, email })
      });
      const data = await response.json();
      if (response.ok && data.url) {
        clearCart();
        window.location.href = data.url;
      } else {
        setMessage(data.error || 'Unable to start payment session.');
      }
    } catch (error) {
      console.error(error);
      setMessage('Payment gateway error. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="section-title">Payment Gateway</h2>
      {cartItems.length === 0 ? (
        <div className="alert">Your cart is empty. Add some dishes before checking out.</div>
      ) : (
        <div className="payment-panel">
          <p>Enter your email and confirm your order below.</p>
          <label>
            <div style={{ marginBottom: '8px' }}>Email address</div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #ddd' }}
            />
          </label>

          <div style={{ marginTop: '20px' }}>
            <h3>Order Summary</h3>
            {cartItems.map((item) => (
              <div key={item._id} className="cart-row">
                <span>{item.name} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div style={{ marginTop: '18px', textAlign: 'right' }}>
              <strong>Total: ${total.toFixed(2)}</strong>
            </div>
            {message && <div className="alert" style={{ marginTop: '18px' }}>{message}</div>}
            <button className="button" onClick={handlePayment} disabled={loading} style={{ marginTop: '22px' }}>
              {loading ? 'Starting payment...' : 'Pay with Stripe'}
            </button>
          </div>
        </div>
      )}
      <button className="button-secondary" style={{ marginTop: '18px' }} onClick={() => navigate('/')}>Back to Menu</button>
    </div>
  );
}
