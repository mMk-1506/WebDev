import CartSidebar from './components/CartSidebar';
import Navbar from './components/Navbar';
import PaymentPage from './components/PaymentPage';
import ShoeCatalog from './components/ShoeCatalog';
import { CartProvider, useCart } from './context/CartContext';

function Storefront() {
  const { page } = useCart();

  return (
    <div className="page">
      <Navbar />

      <main className="main-container">
        {page === 'payment' ? (
          <PaymentPage />
        ) : (
          <div className="layout">
            <ShoeCatalog />
            <CartSidebar />
          </div>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Storefront />
    </CartProvider>
  );
}