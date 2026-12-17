import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

function Shop({ onAddToCart }) {
  return (
    <main className="shop-page">
      <section className="shop-intro">
        <p className="eyebrow">ОТКРОЙ СВОЁ СИЯНИЕ</p>

        <h1>Мир MELORA</h1>

        <p>Маленькие детали для твоей красоты каждый день.</p>
      </section>

      <section className="shop-content">
        <div className="shop-heading">
          <h2>Все продукты</h2>
          <span>{products.length} продуктов</span>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Shop;
