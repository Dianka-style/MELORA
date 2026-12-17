import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useNavigate,
  useParams,
} from "react-router-dom";

import heroImage from "./assets/melora-hero.png";

import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Sparkles,
  Check,
} from "lucide-react";

import { products } from "./data/products";
import meloraHero from "./assets/melora-hero.png";

import "./styles/global.css";
import "./styles/app.css";

const money = (value) =>
  new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);

function Header({ cartCount, favorites, search, setSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="header">
      <button
        className="icon-button mobile-menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Открыть меню"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <Link to="/" className="logo">
        MELORA<span>✦</span>
      </Link>

      <nav className={`navigation ${menuOpen ? "navigation-open" : ""}`}>
        <NavLink to="/" onClick={() => setMenuOpen(false)}>
          Главная
        </NavLink>
        <NavLink to="/shop" onClick={() => setMenuOpen(false)}>
          Каталог
        </NavLink>
        <NavLink to="/glow-finder" onClick={() => setMenuOpen(false)}>
          Подбор ухода
        </NavLink>
        <NavLink to="/our-story" onClick={() => setMenuOpen(false)}>
          О бренде
        </NavLink>
      </nav>

      <div className="header-actions">
        <button
          className="icon-button"
          onClick={() => setSearchOpen(!searchOpen)}
          aria-label="Поиск"
        >
          <Search />
        </button>

        <Link to="/favorites" className="icon-button" aria-label="Избранное">
          <Heart />
          {favorites.length > 0 && (
            <span className="icon-count">{favorites.length}</span>
          )}
        </Link>

        <Link to="/bag" className="icon-button" aria-label="Корзина">
          <ShoppingBag />
          <span className="icon-count">{cartCount}</span>
        </Link>
      </div>

      {searchOpen && (
        <div className="search-panel">
          <Search size={19} />
          <input
            autoFocus
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Найти любимый продукт..."
          />
          <Link to="/shop" onClick={() => setSearchOpen(false)}>
            Искать
          </Link>
          <button
            className="icon-button"
            onClick={() => {
              setSearchOpen(false);
              setSearch("");
            }}
          >
            <X size={18} />
          </button>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <Link to="/" className="logo">
        MELORA<span>✦</span>
      </Link>
      <p>Красота в каждой детали</p>
      <div className="footer-links">
        <Link to="/shop">Каталог</Link>
        <Link to="/our-story">О бренде</Link>
        <Link to="/favorites">Избранное</Link>
      </div>
      <small>© 2026 MELORA. Все права защищены.</small>
    </footer>
  );
}

function ProductCard({ product, addToCart, favorites, toggleFavorite }) {
  const favorite = favorites.includes(product.id);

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
          className={`favorite-button ${favorite ? "is-favorite" : ""}`}
          onClick={() => toggleFavorite(product.id)}
          aria-label="Добавить в избранное"
        >
          <Heart size={19} fill={favorite ? "currentColor" : "none"} />
        </button>

        <button
          className="product-add"
          onClick={() => addToCart(product)}
          aria-label="Добавить в корзину"
        >
          <Plus size={19} />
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

        <strong className="product-price">{money(product.price)}</strong>
      </div>
    </article>
  );
}

function Home(props) {
  return (
    <>
      <section className="hero">
        <img
          src="/src/assets/melora-hero.png"
          alt="MELORA Beauty"
          className="hero-background"
        />

        <div className="hero-content">
          <p className="eyebrow">ТВОЙ ЕЖЕДНЕВНЫЙ РИТУАЛ КРАСОТЫ</p>

          <h1>
            Красота
            <br />в каждой детали.
          </h1>

          <p className="hero-description">
            Открой своё естественное сияние вместе с MELORA. Косметика для
            маленьких моментов счастья.
          </p>

          <Link to="/shop" className="primary-button">
            СМОТРЕТЬ КОЛЛЕКЦИЮ <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="bestsellers page-section">
        <div className="section-heading">
          <p className="eyebrow">КОЛЛЕКЦИЯ MELORA</p>
          <h2>Любимые продукты</h2>
          <p>Маленькие детали для твоего сияния каждый день.</p>
        </div>

        <div className="product-grid">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} {...props} />
          ))}
        </div>

        <Link to="/shop" className="outline-button">
          СМОТРЕТЬ ВСЕ ПРОДУКТЫ <ArrowRight size={15} />
        </Link>
      </section>

      <section className="brand-message">
        <p className="eyebrow">МАЛЕНЬКИЙ МОМЕНТ ДЛЯ СЕБЯ</p>
        <h2>Сияй по-своему.</h2>
        <p>
          Красота не требует совершенства. Она живёт в деталях, которые помогают
          тебе чувствовать себя собой.
        </p>
        <Link to="/our-story">ПОЗНАКОМИТЬСЯ С MELORA →</Link>
      </section>
    </>
  );
}

function Shop(props) {
  const filtered = products.filter((product) => {
    const query = props.search.toLowerCase();
    return [
      product.name,
      product.originalName,
      product.category,
      product.description,
      product.shade,
    ]
      .join(" ")
      .toLowerCase()
      .includes(query);
  });

  const [category, setCategory] = useState("Все");

  const visible = filtered.filter(
    (product) => category === "Все" || product.category === category,
  );

  return (
    <main className="shop-page">
      <section className="shop-intro">
        <p className="eyebrow">ОТКРОЙ СВОЁ СИЯНИЕ</p>
        <h1>Мир MELORA</h1>
        <p>Маленькие детали для твоей красоты каждый день.</p>
      </section>

      <section className="shop-content page-section">
        <div className="shop-heading">
          <h2>Все продукты</h2>
          <span>{visible.length} продуктов</span>
        </div>

        <div className="category-filters">
          {["Все", "Губы", "Уход", "Лицо"].map((item) => (
            <button
              key={item}
              className={category === item ? "filter-active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {visible.length > 0 ? (
          <div className="product-grid">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} {...props} />
            ))}
          </div>
        ) : (
          <p className="empty-state">
            Ничего не найдено. Попробуй другой запрос.
          </p>
        )}
      </section>
    </main>
  );
}

function ProductPage({ addToCart, favorites, toggleFavorite }) {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <EmptyState
        title="Продукт не найден"
        text="Попробуй вернуться в каталог."
      />
    );
  }
  return (
    <main className="product-detail page-section">
      <div className="detail-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="detail-info">
        <p className="eyebrow">{product.originalName}</p>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <p className="detail-shade">Оттенок: {product.shade}</p>
        <h2>{money(product.price)}</h2>

        <button
          className="primary-button"
          onClick={() => {
            addToCart(product);
            setAdded(true);
          }}
        >
          {added ? (
            <>
              <Check size={17} /> ДОБАВЛЕНО В КОРЗИНУ
            </>
          ) : (
            "ДОБАВИТЬ В КОРЗИНУ"
          )}
        </button>

        <button
          className="outline-button"
          onClick={() => toggleFavorite(product.id)}
        >
          <Heart
            size={17}
            fill={favorites.includes(product.id) ? "currentColor" : "none"}
          />
          {favorites.includes(product.id) ? "В ИЗБРАННОМ" : "В ИЗБРАННОЕ"}
        </button>

        <div className="detail-description">
          <h3>О продукте</h3>
          <p>
            {product.description}. Познакомься с продуктом из коллекции MELORA.
          </p>
          <p>Оттенок: {product.shade}</p>
        </div>
      </div>
    </main>
  );
}

function Favorites({ ...props }) {
  const items = products.filter((product) =>
    props.favorites.includes(product.id),
  );

  return (
    <main className="page-section">
      <div className="section-heading">
        <p className="eyebrow">ТВОЯ КОЛЛЕКЦИЯ</p>
        <h1>Избранное</h1>
      </div>

      {items.length ? (
        <div className="product-grid">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} {...props} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Здесь пока пусто"
          text="Добавляй понравившиеся продукты в избранное."
        />
      )}
    </main>
  );
}

function Bag({ cart, setCart }) {
  const navigate = useNavigate();

  const changeQuantity = (id, amount) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + amount } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const [orderName, setOrderName] = useState("");
  const [orderEmail, setOrderEmail] = useState("");
  const [ordered, setOrdered] = useState(false);

  if (ordered) {
    return (
      <EmptyState
        title="Спасибо за заказ!"
        text="Это демонстрационный магазин. Заказ не отправлен и оплата не производилась."
      />
    );
  }

  return (
    <main className="page-section bag-page">
      <div className="section-heading">
        <p className="eyebrow">ТВОИ БЬЮТИ-ЛЮБИМЧИКИ</p>
        <h1>Корзина</h1>
      </div>

      {!cart.length ? (
        <EmptyState
          title="Твоя корзина пока пуста"
          text="Самое время найти что-нибудь красивое."
        />
      ) : (
        <>
          <div className="bag-items">
            {cart.map((item) => (
              <div className="bag-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="bag-item-info">
                  <h3>{item.name}</h3>
                  <p>{item.shade}</p>
                  <strong>{money(item.price)}</strong>
                  <div className="quantity-control">
                    <button onClick={() => changeQuantity(item.id, -1)}>
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => changeQuantity(item.id, 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <button
                  className="remove-button"
                  onClick={() =>
                    setCart((current) =>
                      current.filter((x) => x.id !== item.id),
                    )
                  }
                  aria-label="Удалить товар"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          <div className="checkout">
            <h2>Оформление заказа</h2>
            <div className="checkout-total">
              <span>Итого</span>
              <strong>{money(total)}</strong>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                setOrdered(true);
                setCart([]);
              }}
            >
              <label>
                Имя
                <input
                  required
                  value={orderName}
                  onChange={(e) => setOrderName(e.target.value)}
                  placeholder="Как к тебе обращаться?"
                />
              </label>
              <label>
                Электронная почта
                <input
                  required
                  type="email"
                  value={orderEmail}
                  onChange={(e) => setOrderEmail(e.target.value)}
                  placeholder="name@example.com"
                />
              </label>
              <button className="primary-button" type="submit">
                ОФОРМИТЬ ДЕМО-ЗАКАЗ
              </button>
            </form>
            <small>
              Демонстрационная форма. Реальная оплата и отправка заказа не
              подключены.
            </small>
          </div>
        </>
      )}
    </main>
  );
}

function GlowFinder(props) {
  const [choice, setChoice] = useState("Губы");
  const [result, setResult] = useState(false);

  const suggestions = products.filter((product) => product.category === choice);

  return (
    <main className="page-section finder-page">
      <div className="section-heading">
        <p className="eyebrow">ТВОЙ ПЕРСОНАЛЬНЫЙ РИТУАЛ</p>
        <h1>Подбор ухода</h1>
        <p>Расскажи, что тебе хочется подчеркнуть.</p>
      </div>

      <div className="finder-box">
        <Sparkles size={30} />
        <h2>Что ты ищешь сегодня?</h2>

        <div className="category-filters">
          {["Губы", "Уход", "Лицо"].map((item) => (
            <button
              key={item}
              className={choice === item ? "filter-active" : ""}
              onClick={() => {
                setChoice(item);
                setResult(false);
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <button className="primary-button" onClick={() => setResult(true)}>
          ПОДОБРАТЬ ПРОДУКТЫ
        </button>
      </div>

      {result && (
        <div className="product-grid finder-results">
          {suggestions.map((product) => (
            <ProductCard key={product.id} product={product} {...props} />
          ))}
        </div>
      )}
    </main>
  );
}

function OurStory() {
  return (
    <main className="story-page">
      <section className="story-hero">
        <p className="eyebrow">ЗНАКОМСТВО С MELORA</p>
        <h1>Красота в каждой детали.</h1>
        <p>Бренд, созданный для маленьких моментов сияния.</p>
      </section>

      <section className="story-content page-section">
        <p className="eyebrow">НАША ФИЛОСОФИЯ</p>
        <h2>Сияние начинается с тебя.</h2>
        <p>
          МЕЛОРА — это мир нежных оттенков, сияющих текстур и маленьких
          ежедневных ритуалов. Мы верим, что красота живёт в деталях и в том,
          как ты чувствуешь себя.
        </p>
        <Link to="/shop" className="primary-button">
          ОТКРЫТЬ КОЛЛЕКЦИЮ
        </Link>
      </section>
    </main>
  );
}

function EmptyState({ title, text }) {
  return (
    <div className="empty-state">
      <Sparkles size={30} />
      <h2>{title}</h2>
      <p>{text}</p>
      <Link to="/shop" className="primary-button">
        ПЕРЕЙТИ В КАТАЛОГ
      </Link>
    </div>
  );
}

function Store() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("melora-cart")) || [];
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("melora-favorites")) || [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  useEffect(() => {
    localStorage.setItem("melora-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("melora-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  };

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const shared = {
    addToCart,
    favorites,
    toggleFavorite,
  };

  return (
    <BrowserRouter>
      <div className="app">
        <Header
          cartCount={cartCount}
          favorites={favorites}
          search={search}
          setSearch={setSearch}
        />

        <Routes>
          <Route path="/" element={<Home {...shared} />} />
          <Route path="/shop" element={<Shop {...shared} search={search} />} />
          <Route path="/product/:id" element={<ProductPage {...shared} />} />
          <Route path="/favorites" element={<Favorites {...shared} />} />
          <Route path="/bag" element={<Bag cart={cart} setCart={setCart} />} />
          <Route path="/glow-finder" element={<GlowFinder {...shared} />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route
            path="*"
            element={
              <EmptyState
                title="Страница не найдена"
                text="Такой страницы пока нет."
              />
            }
          />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default function App() {
  return <Store />;
}
