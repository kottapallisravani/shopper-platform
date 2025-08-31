import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import "./navbar.css";
import logo from "../assets/logo.png";
import cart_icon from "../assets/cart_icon.png";
import { ShopContext } from "../../context/ShopContext";

const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { getTotalCartItems } = useContext(ShopContext);

  const handleMenuClick = (menuName) => {
    setMenu(menuName);
    setIsMobileMenuOpen(false); // close menu on click
  };

  return (
    <div className="navbar">
      {/* Logo */}
      <div className="nav-logo">
        <img src={logo} alt="Logo" />
        <p>SHOPPER</p>
      </div>

      {/* Hamburger */}
      <div
        className="hamburger"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <div></div>
        <div></div>
        <div></div>
      </div>

      {/* Menu Items */}
      <ul className={`nav-menu ${isMobileMenuOpen ? "active" : ""}`}>
        <li
          onClick={() => handleMenuClick("shop")}
          className={menu === "shop" ? "active" : ""}
        >
          <Link to="/">Shop</Link>
        </li>
        <li
          onClick={() => handleMenuClick("mens")}
          className={menu === "mens" ? "active" : ""}
        >
          <Link to="/mens">Men</Link>
        </li>
        <li
          onClick={() => handleMenuClick("womens")}
          className={menu === "womens" ? "active" : ""}
        >
          <Link to="/womens">Women</Link>
        </li>
        <li
          onClick={() => handleMenuClick("kids")}
          className={menu === "kids" ? "active" : ""}
        >
          <Link to="/kids">Kids</Link>
        </li>

        {/* Login & Cart inside menu on mobile */}
        <div className="nav-login-cart mobile">
          <Link to="/login">
            <button>Login</button>
          </Link>
          <Link to="/cart">
            <img src={cart_icon} alt="Cart" />
          </Link>
          <div className="nav-cart-count">{getTotalCartItems()}</div>
        </div>
      </ul>

      {/* Desktop login-cart */}
     
    </div>
  );
};

export default Navbar;
