import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import CartItem from "../components/CartItem.jsx";

export default function Cart() {
  const { items, totalItems, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="state">
        <h1>Your cart is empty</h1>
        <p>Add something you like and it will show up here.</p>
        <Link to="/" className="btn">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <section className="cart">
      <h1>Your cart</h1>
      <div className="cart__layout">
        <ul className="cart__list">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>

        <aside className="summary">
          <h2>Order summary</h2>
          <p className="summary__row">
            <span>Items</span>
            <span>{totalItems}</span>
          </p>
          <p className="summary__row summary__row--total">
            <span>Grand total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </p>
          <button
            type="button"
            className="btn btn--large"
            onClick={() => alert("Checkout is not part of this milestone.")}
          >
            Checkout
          </button>
          <button type="button" className="btn btn--ghost" onClick={clearCart}>
            Clear cart
          </button>
          <Link to="/" className="center">
            Continue shopping
          </Link>
        </aside>
      </div>
    </section>
  );
}
