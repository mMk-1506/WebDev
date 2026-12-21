import { useState } from 'react';
import { SHOES } from './data/shoes';

export default function App() {
  const [cart, setCart] = useState([]);
  const [activeNav, setActiveNav] = useState('Home');

  const handleAddToCart = (shoe) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === shoe.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === shoe.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prevCart, { ...shoe, quantity: 1 }];
    });
  };

  const handleDecreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const totalCost = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="page">
      <header className="navbar">
        <div className="brand" aria-label="Shoe Store">
          👟
        </div>
        <nav className="nav-links">
          {['Home', 'Categories', 'About Us'].map((label) => (
            <button
              key={label}
              type="button"
              className={`nav-link ${activeNav === label ? 'active' : ''}`}
              onClick={() => setActiveNav(label)}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="layout">
        <section className="catalog" aria-label="Available Shoes">
          {SHOES.map((shoe) => (
            <article key={shoe.id} className="shoe-card">
              <div className="shoe-image-wrap">
                <img src={shoe.image} alt={shoe.name} className="shoe-image" />
              </div>
              <h2 className="shoe-name">{shoe.name}</h2>
              <p className="shoe-price">${shoe.price}</p>
              <button
                type="button"
                className="add-btn"
                onClick={() => handleAddToCart(shoe)}
              >
                Add to Cart
              </button>
            </article>
          ))}
        </section>

        <aside className="cart-panel" aria-label="Shopping Cart">
          <div className="cart-header">
            <h2>Cart</h2>
            <p className="cart-total">Total: ${totalCost.toFixed(2)}</p>
          </div>

          {cart.length === 0 ? (
            <p className="cart-empty">Your cart is empty.</p>
          ) : (
            <ul className="cart-list">
              {cart.map((item) => (
                <li key={item.id} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-thumb"
                  />
                  <div className="cart-info">
                    <p className="cart-name">{item.name}</p>
                    <p className="cart-price">${item.price}</p>
                  </div>
                  <div className="qty-controls">
                    <button
                      type="button"
                      className="qty-btn"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => handleAddToCart(item)}
                    >
                      +
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => handleDecreaseQuantity(item.id)}
                    >
                      -
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </main>
    </div>
  );
}