import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import logoImage from '../assets/logotop.jpg';
import './Header.css';

const Header = () => {
  const [userRole, setUserRole] = useState(null);
  const [userEmail, setUserEmail] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    const email = localStorage.getItem('userEmail');
    setUserRole(role);
    setUserEmail(email);

    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalQty);
    };

    updateCartCount();
    window.addEventListener('cartUpdated', updateCartCount);

    return () => window.removeEventListener('cartUpdated', updateCartCount);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUserRole(null);
    setUserEmail(null);
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="logo">
        <Link to="/">
          <img src={logoImage} alt="GAI Grill Logo" className="logo-image" />
        </Link>
        <span className="logo-text">GAI Grill</span>
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <div className="menu-dropdown">
          <Link to="/menu">Menu ▼</Link>
            
          <div className="dropdown-content">
            <Link to="/soup-salads">Soup & Salads</Link>
            <Link to="/tandoori-starters">Tandoori Starters</Link>
            <Link to="/tandoori-mains">Tandoori Mains & Sizzlers</Link>
            <Link to="/beverages">Beverages</Link>
            <Link to="/sides">Sides</Link>
            <Link to="/ice-creams">Ice Creams</Link>
          </div>
        </div>
        <Link to="/about-us">About Us</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <div className="header-right">
        <Link to="/cart" className="cart-icon">
          <FaShoppingCart />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>

        {!userRole ? (
          <>
            <Link to="/login" className="login-btn">Login</Link>
            <Link to="/signup" className="login-btn">Register</Link>
          </>
        ) : (
          <>
            <span className="user-email" style={{ marginRight: '15px' }}>
              {userEmail || 'User'}
            </span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
