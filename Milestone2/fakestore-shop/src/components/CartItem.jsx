import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function CartItem({ item }) {
  const { increase, decrease, removeFromCart } = useCart();

  return (
    <li className="cart-item">
      <Link to={`/product/${item.id}`} className="cart-item__img">
        <img src={item.image} alt={item.title} />
      </Link>

      <div className="cart-item__info">
        <Link to={`/product/${item.id}`} className="cart-item__title">
          {item.title}
        </Link>
        <p className="muted">${item.price.toFixed(2)} each</p>
        <button type="button" className="link-btn" onClick={() => removeFromCart(item.id)}>
          Remove
        </button>
      </div>

      <div className="qty" role="group" aria-label={`Quantity for ${item.title}`}>
        <button type="button" onClick={() => decrease(item.id)} aria-label="Decrease quantity">
          -
        </button>
        <span>{item.quantity}</span>
        <button type="button" onClick={() => increase(item.id)} aria-label="Increase quantity">
          +
        </button>
      </div>

      <p className="cart-item__total">${(item.price * item.quantity).toFixed(2)}</p>
    </li>
  );
}
