import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  FaHome, 
  FaSuitcase, 
  FaTag, 
  FaInfoCircle, 
  FaUser,
  FaBars,
  FaTimes,
  FaSearch,
  FaSignOutAlt,
  FaUserCircle,
  FaCalendarCheck // 👈 Added for My Bookings
} from 'react-icons/fa';
import './Header.css';

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Check for logged in user
  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (e) {
        console.error('Error parsing user data:', e);
      }
    }
  }, [location]); // Re-check when location changes

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsSearchOpen(false);
  }, [location]);

  const handleLogout = () => {
    // Clear user data from localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('rememberedEmail');
    
    // Update state
    setUser(null);
    
    // Redirect to home
    navigate('/');
    
    // Optional: Show logout message
    alert('Logged out successfully!');
  };

  const navLinks = [
    { path: '/', name: 'Home', icon: <FaHome /> },
    { path: '/packages', name: 'Packages', icon: <FaSuitcase /> },
    { path: '/offers', name: 'Offers', icon: <FaTag /> },
    { path: '/about', name: 'About', icon: <FaInfoCircle /> },
  ];

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="logo">
          <span className="logo-icon">✈️</span>
          <span className="logo-text">Travel<span className="gradient">Quest</span></span>
        </Link>

        {/* Desktop Navigation */}
        <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.icon}
              <span>{link.name}</span>
            </Link>
          ))}
          
          {/* ✅ ADD MY BOOKINGS LINK - ONLY WHEN LOGGED IN */}
          {user && (
            <Link
              to="/my-bookings"
              className={`nav-link ${location.pathname === '/my-bookings' ? 'active' : ''}`}
            >
              <FaCalendarCheck />
              <span>My Bookings</span>
            </Link>
          )}
        </nav>

        {/* Right Section */}
        <div className="header-right">
          <button 
            className="search-toggle"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            aria-label="Search"
          >
            <FaSearch />
          </button>

          {user ? (
            // Logged in user view
            <>
              {/* ✅ ADD MY BOOKINGS ICON BUTTON FOR MOBILE */}
              <Link to="/my-bookings" className="auth-btn mobile-bookings">
                <FaCalendarCheck />
              </Link>
              
              <Link to="/profile" className="auth-btn profile-btn">
                <FaUserCircle />
                <span className="user-name">{user.name || 'Profile'}</span>
              </Link>
              <button 
                onClick={handleLogout} 
                className="auth-btn logout-btn"
                aria-label="Logout"
              >
                <FaSignOutAlt />
                <span className="logout-text">Logout</span>
              </button>
            </>
          ) : (
            // Not logged in view
            <>
              <Link to="/login" className="auth-btn login">
                <FaUser />
                <span>Login</span>
              </Link>

              <Link to="/register" className="auth-btn register">
                Sign Up
              </Link>
            </>
          )}

          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Search Bar */}
        <div className={`search-bar ${isSearchOpen ? 'active' : ''}`}>
          <input 
            type="text" 
            placeholder="Search destinations, packages..." 
            className="search-input"
          />
          <button className="search-btn">Search</button>
        </div>
      </div>
    </header>
  );
}

export default Header;