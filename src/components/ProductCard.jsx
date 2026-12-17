function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />

        {product.label && (
          <span className="product-label">{product.label}</span>
        )}

        <button
          className="product-add"
          onClick={() => onAddToCart(product)}
          aria-label={`Add ${product.name} to bag`}
        >
          +
        </button>
      </div>

      <div className="product-info">
        <div>
          <h3>{product.name}</h3>
          <span className="product-original-name">{product.originalName}</span>
          <p>{product.description}</p>
          <span className="product-shade">{product.shade}</span>
        </div>

        <span className="product-price">
          {new Intl.NumberFormat("ru-RU", {
            style: "currency",
            currency: "RUB",
            maximumFractionDigits: 0,
          }).format(product.price)}
        </span>
      </div>
    </article>
  );
}

export default ProductCard;
