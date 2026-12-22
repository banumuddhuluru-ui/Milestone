
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { totalItems } = useCart();

  const [dark, setDark] = useState(
    () => localStorage.getItem("miramart-theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("miramart-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand">
          MiraMart
        </Link>

        <nav className="navbar__links" aria-label="Main">
          <NavLink to="/" end>
            Products
          </NavLink>

          <NavLink to="/cart" className="navbar__cart">
            Cart
            <span className="badge" aria-label={`${totalItems} items in cart`}>
              {totalItems}
            </span>
          </NavLink>

          <button
            type="button"
            className="btn btn--ghost btn--small"
            onClick={() => setDark((d) => !d)}
            aria-pressed={dark}
          >
            {dark ? "Light" : "Dark"}
          </button>
        </nav>
      </div>
    </header>
  );
}

