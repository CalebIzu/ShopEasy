import { Link } from 'react-router';

export default function ProductCard({ product }) {
  return (
    <article className="card">
      <Link to={`/products/${product.id}`}>
        <img
          src={product.thumbnail}
          alt={product.title}
          width="220"
          height="160"
          loading="lazy"
        />

        <h3>{product.title}</h3>
      </Link>

      <p className="price">${product.price}</p>
    </article>
  );
}