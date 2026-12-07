import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import Rating from "./Rating.jsx";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="card">
      <Link to={`/product/${product.id}`} className="card__image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className="card__body">
        <h3 className="card__title">
          <Link to={`/product/${product.id}`}>{product.title}</Link>
        </h3>
        <Rating rate={product.rating?.rate} count={product.rating?.count} />
        <p className="card__price">${product.price.toFixed(2)}</p>
        <button type="button" className="btn" onClick={() => addToCart(product)}>
          Add to cart
        </button>
      </div>
    </article>
  );
}
