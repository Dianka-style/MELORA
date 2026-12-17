import { useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

function Bag({ cart = [], setCart }) {
  const [ordered, setOrdered] = useState(false);

  const money = (value) =>
    new Intl.NumberFormat("ru-RU", {
      style: "currency",
      currency: "RUB",
      maximumFractionDigits: 0,
    }).format(value);

  const increase = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      )
    );
  };

  const decrease = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: (item.quantity || 1) - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  const totalCount = cart.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );

  if (ordered) {
    return (
      <section className="bag-page bag-empty">
        <ShoppingBag size={48} />
        <h2>Спасибо за заказ!</h2>
        <p>Мы скоро свяжемся с вами.</p>
        <Link to="/shop" className="bag-checkout">Вернуться в магазин</Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="bag-page bag-empty">
        <ShoppingBag size={48} />
        <h2>Ваша корзина пуста</h2>
        <p>Добавьте товары, чтобы оформить заказ.</p>
        <Link to="/shop" className="bag-checkout">Перейти в магазин</Link>
      </section>
    );
  }

  return (
    <section className="bag-page">
      <div className="bag-header">
        <h1>Корзина ({totalCount})</h1>
        <button className="bag-clear" onClick={clearCart}>
          Очистить
        </button>
      </div>

      <div className="bag-items">
        {cart.map((item) => (
          <article key={item.id} className="bag-item">
            <img src={item.image} alt={item.name} />

            <div className="bag-item-info">
              <h3>
                <Link to={/product/${item.id}}>{item.name}</Link>
              </h3>
              {item.shade && <p>{item.shade}</p>}
              <strong>{money(item.price)}</strong>
            </div>

            <div className="bag-item-actions">
              <button onClick={() => decrease(item.id)} aria-label="Уменьшить">
                <Minus size={16} />
              </button>
              <span>{item.quantity || 1}</span>
              <button onClick={() => increase(item.id)} aria-label="Увеличить">
                <Plus size={16} />
              </button>
              <button
                className="bag-remove"
                onClick={() => removeItem(item.id)}
                aria-label="Удалить"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="bag-summary">
        <div className="bag-total">
          <span>Итого:</span>
          <strong>{money(total)}</strong>
        </div>
        <button
          className="bag-checkout"
          onClick={() => {
            setOrdered(true);
            setCart([]);
          }}
        >
          Оформить заказ
        </button>
      </div>
    </section>
  );
}

export default Bag;