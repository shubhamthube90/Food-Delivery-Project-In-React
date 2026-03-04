import React from "react";
import { NavLink } from "react-router-dom";
import { FiShoppingCart, FiMenu } from "react-icons/fi";

export default function TopNavbar({ cartCount, onCartOpen }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-custom navbar-dark">
      <div className="container">
        <NavLink to="/" className="navbar-brand d-flex align-items-center gap-2">
          <div className="brand-badge d-flex align-items-center gap-2 px-3 py-2">
            <span style={{fontWeight:800}}>FE</span>
            <small className="text-white-50">FoodieExpress</small>
          </div>
        </NavLink>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <FiMenu size={20} />
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-4 me-auto">
            <li className="nav-item "><NavLink to="/" className="nav-link">Home</NavLink></li>
            <li className="nav-item"><NavLink to="/menu" className="nav-link">Menu</NavLink></li>
            <li className="nav-item"><NavLink to="/offers" className="nav-link">Offers</NavLink></li>
            <li className="nav-item"><NavLink to="/about" className="nav-link">About</NavLink></li>
            <li className="nav-item"><NavLink to="/contact" className="nav-link">Contact</NavLink></li>
          </ul>

          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-outline-light position-relative" onClick={onCartOpen}>
              <FiShoppingCart size={18} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            <a className="btn btn-light btn-sm d-none d-md-inline" href="#download">Download App</a>
          </div>
        </div>
      </div>
    </nav>
  );
}
