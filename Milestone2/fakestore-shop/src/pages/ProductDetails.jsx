import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import { productUrl } from "../api/api.js";
import { useCart } from "../context/CartContext.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import Rating from "../components/Rating.jsx";

export default function ProductDetails() {
  const { id } = useParams();
  const { data: product, loading, error, retry } = useFetch(productUrl(id));
  const { addToCart } = useCart();

  if (loading) return <Loader text="Loading product..." />;
  if (error || !product)
    return (
      <>
        <ErrorMessage message="This product could not be loaded." onRetry={retry} />
        <p className="center">
          <Link to="/">Back to products</Link>
        </p>
      </>
    );

  return (
    <section className="details">
      <Link to="/" className="back-link">
        Back to products
      </Link>
      <div className="details__layout">
        <div className="details__image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="details__info">
          <p className="chip">{product.category}</p>
          <h1>{product.title}</h1>
          <Rating rate={product.rating?.rate} count={product.rating?.count} />
          <p className="details__price">${product.price.toFixed(2)}</p>
          <p className="details__desc">{product.description}</p>
          <button type="button" className="btn btn--large" onClick={() => addToCart(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </section>
  );
}
