import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { page, totalItems, goToStore, goToPayment, cart } = useCart();

  return (
    <header className="navbar">
      <button
        type="button"
        className="brand"
        onClick={goToStore}
        aria-label="Shoe Store Home"
      >
        👟
      </button>

      <nav className="nav-links" aria-label="Store Navigation">
        <button
          type="button"
          className={`nav-link ${page === 'store' ? 'active' : ''}`}
          onClick={goToStore}
        >
          Shop
        </button>
        <button
          type="button"
          className={`nav-link ${page === 'payment' ? 'active' : ''}`}
          onClick={goToPayment}
          disabled={cart.length === 0}
        >
          Payment ({totalItems})
        </button>
      </nav>
    </header>
  );
}