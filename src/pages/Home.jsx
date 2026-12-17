import { Link } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import heroImage from "../assets/melora-hero.png";

function Home({ onAddToCart }) {
  return (
    <>
      {/* Первый экран */}

      <section className="hero">
        <img
          src={heroImage}
          alt="Beauty-модель MELORA"
          className="hero-background"
        />

        <div className="hero-content">
          <p className="eyebrow">ТВОЙ ЕЖЕДНЕВНЫЙ РИТУАЛ КРАСОТЫ</p>

          <h1>
            Красота
            <br />в каждой детали.
          </h1>

          <p className="hero-description">
            Открой своё естественное сияние вместе с MELORA. Косметика, которая
            подчёркивает твою красоту.
          </p>

          <Link to="/shop" className="primary-button">
            СМОТРЕТЬ КОЛЛЕКЦИЮ <span>→</span>
          </Link>
        </div>
      </section>

      {/* Бестселлеры */}
      <section className="bestsellers">
        <div className="section-heading">
          <p className="eyebrow">КОЛЛЕКЦИЯ MELORA</p>
          <h2>Любимые продукты</h2>
          <p>Маленькие детали для твоего сияния каждый день.</p>
        </div>

        <div className="product-grid">
          {products.slice(0, 3).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>

        <Link to="/shop" className="primary-button shop-link">
          СМОТРЕТЬ ВСЕ ПРОДУКТЫ →
        </Link>
      </section>

      {/* Блок о философии бренда */}
      <section className="brand-message">
        <p className="eyebrow">МАЛЕНЬКИЙ МОМЕНТ ДЛЯ СЕБЯ</p>
        <h2>Сияй по-своему.</h2>

        <p>
          Красота — не про совершенство. Она в деталях, которые помогают тебе
          чувствовать себя красивой.
        </p>

        <Link to="/shop">ОТКРЫТЬ КОЛЛЕКЦИЮ →</Link>
      </section>
    </>
  );
}

export default Home;
