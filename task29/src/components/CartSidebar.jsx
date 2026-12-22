import { useCart } from '../context/CartContext';

export default function CartSidebar() {
  const {
    cart,
    totalCost,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    goToPayment,
    orderConfirmation,
  } = useCart();

  return (
    <aside className="cart-panel" aria-label="Shopping Cart">
      <div className="cart-header">
        <h2>Cart</h2>
        <p className="cart-total">Total: ${totalCost.toFixed(2)}</p>
      </div>

      {orderConfirmation && cart.length === 0 && (
        <div className="order-banner" role="status">
          <strong>Payment confirmed</strong> — Order #{orderConfirmation.orderId} (
          ${orderConfirmation.amount.toFixed(2)}).
        </div>
      )}

      {cart.length === 0 ? (
        <p className="cart-empty">Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-thumb" />
                <div className="cart-info">
                  <p className="cart-name">{item.name}</p>
                  <p className="cart-price">
                    ${item.price} × {item.quantity}
                  </p>
                </div>
                <div className="qty-controls">
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() => addToCart(item)}
                  >
                    +
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() => decreaseQuantity(item.id)}
                  >
                    -
                  </button>
                  <button
                    type="button"
                    className="remove-btn"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => removeFromCart(item.id)}
                  >
                    ×
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="proceed-btn"
            onClick={goToPayment}
          >
            Proceed to Payment
          </button>
        </>
      )}
    </aside>
  );
}