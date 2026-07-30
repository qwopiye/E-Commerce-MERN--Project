import { NavLink } from "react-router-dom";
import "./index.css";

const Navbar = () => {
  return (
    <header className="navbar">

      {/* LEFT - LOGO */}
      <div className="logo">
        <h2>Shopingo</h2>
      </div>

      {/* CENTER - SEARCH */}
      <div className="search">
        <input type="text" placeholder="Search products..." />
        <button>🔍</button>
      </div>

      {/* RIGHT - LINKS */}
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/registration">Register</NavLink>
        <NavLink to="/cart">Cart</NavLink>
        <NavLink to="/login">Login 🛒</NavLink>
        <NavLink to="/payment">Payment</NavLink>

      
      </div>

    </header>
  );
};

export default Navbar;