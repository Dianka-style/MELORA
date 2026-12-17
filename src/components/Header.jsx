import { Link, NavLink } from "react-router-dom";

import { Search, Heart, ShoppingBag, Menu } from "lucide-react";

function Header({ cartCount }) {
  return (
    <header className="header">
      <button className="menu-button" aria-label="Меню">
        <Menu size={21} strokeWidth={1.5} />
      </button>

      <Link to="/" className="logo">
        MELORA<span>✦</span>
      </Link>

      <nav className="navigation">
        <NavLink to="/shop">Каталог</NavLink>
        <NavLink to="/glow-finder">Подбор ухода</NavLink>
        <NavLink to="/our-story">О бренде</NavLink>
      </nav>

      <div className="header-actions">
        <Link to="/shop" aria-label="Поиск">
          <Search size={20} strokeWidth={1.5} />
        </Link>

        <Link to="/favorites" aria-label="Избранное">
          <Heart size={20} strokeWidth={1.5} />
        </Link>

        <Link to="/bag" className="cart-link" aria-label="Корзина">
          <ShoppingBag size={20} strokeWidth={1.5} />
          <span className="cart-count">{cartCount}</span>
        </Link>
      </div>
    </header>
  );
}

export default Header;
