import { Link } from "react-router-dom";

function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} />
        </Link>

        {product.label && (
          <span className="product-label">{product.label}</span>
        )}

        <button
          type="button"
          className="product-add"
          onClick={() => onAddToCart(product)}
          aria-label={`Добавить ${product.name} в корзину`}
        >
          +
        </button>
      </div>

      <div className="product-info">
        <div>
          <Link to={`/product/${product.id}`} className="product-name">
            {product.name}
          </Link>
          <span className="product-original-name">{product.originalName}</span>
          <p>{product.description}</p>
          <span className="product-shade">{product.shade}</span>
        </div>

        <strong className="product-price">
          {new Intl.NumberFormat("ru-RU", {
            style: "currency",
            currency: "RUB",
            maximumFractionDigits: 0,
          }).format(product.price)}
        </strong>
      </div>
    </article>
  );
}

export default ProductCard;
