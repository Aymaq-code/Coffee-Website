import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import { useCoffee } from "../context/CoffeeContext";
import { useAuth } from "../context/AuthProvider.jsx";
import { useCart } from "../context/CartContext.jsx";
import Logo from "./Logo";
import MegaMenu from "./MegaMenu";
import USER_SVG from "../assets/images/home/user-nav.svg";

export default function Navigation() {
  const { isMenuOpen, toggleMenu, closeMenu } = useCoffee();
  const { user, isAuthenticated, logout } = useAuth();
  const { cart } = useCart();
  const location = useLocation();
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    document.body.classList.toggle("overflow-y-hidden", isMenuOpen);
    return () => document.body.classList.remove("overflow-y-hidden");
  }, [isMenuOpen]);

  useEffect(() => {
    closeMenu();
  }, [location.pathname, closeMenu]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    function handlePointerDown(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        closeMenu();
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeMenu();
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen, closeMenu]);

  function handleLogout() {
    logout();
    closeMenu();
  }

  return (
    <nav className="navBar" aria-label="Main navigation" ref={menuRef}>
      <Logo />

      <div
        className={`nav-container${isMenuOpen ? " showMenu" : ""}`}
        id="primary-navigation"
      >
        <ul className="nav-links">
          <li className="has-mega-menu">
            <NavLink className="nav-link" to="/menu" onClick={closeMenu}>
              Menu <span className="nav-link__chevron" aria-hidden="true">⌄</span>
            </NavLink>
            <div className="megaMenus">
              <MegaMenu closeMenu={closeMenu} />
            </div>
            <div className="menuResList" aria-label="Menu shortcuts">
              <Link to="/menu" onClick={closeMenu}>Coffee menu</Link>
              <Link to="/reserve" onClick={closeMenu}>Visit our coffee bar</Link>
            </div>
          </li>
          <li><NavLink className="nav-link" to="/about" onClick={closeMenu}>About</NavLink></li>
          <li><NavLink className="nav-link" to="/blog" onClick={closeMenu}>Journal</NavLink></li>
          <li><NavLink className="nav-link" to="/contact" onClick={closeMenu}>Contact</NavLink></li>
          <li className="showInRes">
            {isAuthenticated ? (
              <button type="button" className="nav-logout" onClick={handleLogout}>Log out</button>
            ) : (
              <Link className="nav-login" to="/login" onClick={closeMenu}>Sign in</Link>
            )}
          </li>
        </ul>
      </div>

      <div className="nav-actions">
        <Link
          to="/cart"
          className="cart-link"
          aria-label={`Shopping cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
          onClick={closeMenu}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 1.9-1.4L21 8H6" />
            <circle cx="10" cy="20" r="1" />
            <circle cx="18" cy="20" r="1" />
          </svg>
          {cartCount > 0 && <span className="cart-count">{cartCount > 99 ? "99+" : cartCount}</span>}
        </Link>

        {isAuthenticated ? (
          <div className="account-menu">
            <Link to="/cart" className="account-link" aria-label={`Account: ${user?.name || "user"}`} onClick={closeMenu}>
              <img src={user?.avatar || USER_SVG} alt="" />
            </Link>
            <button type="button" className="account-logout" onClick={handleLogout}>Log out</button>
          </div>
        ) : (
          <Link to="/login" className="account-link" aria-label="Sign in" onClick={closeMenu}>
            <img src={USER_SVG} alt="" />
          </Link>
        )}
      </div>

      <button
        ref={toggleRef}
        type="button"
        className={`toggle_btn${isMenuOpen ? " is-open" : ""}`}
        aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
        aria-controls="primary-navigation"
        aria-expanded={isMenuOpen}
        onClick={toggleMenu}
      >
        <span className="menu_btn" aria-hidden="true" />
      </button>
    </nav>
  );
}
