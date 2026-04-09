import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';

export default function NavBar() {
  const { cartCount } = useContext(CartContext);

  return (
    <header className="navbar">
      <div className="brand">Hunger Bite</div>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/cart">Cart{cartCount > 0 ? ` (${cartCount})` : ''}</Link>
        <Link to="/checkout">Payment</Link>
      </nav>
    </header>
  );
}
