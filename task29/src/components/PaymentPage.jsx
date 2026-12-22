import { useState } from 'react';
import { useCart } from '../context/CartContext';

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export default function PaymentPage() {
  const {
    cart,
    totalCost,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    goToStore,
    setOrderConfirmation,
  } = useCart();

  const [cardholder, setCardholder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [formError, setFormError] = useState('');

  const handlePaymentSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      setFormError('Your cart is empty. Return to shopping to add shoes.');
      return;
    }

    const cleanCard = cardNumber.replace(/\s/g, '');
    if (cleanCard.length < 16) {
      setFormError('Please enter a valid 16-digit card number.');
      return;
    }
    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      setFormError('Please enter expiry in MM/YY format.');
      return;
    }
    if (cvv.replace(/\D/g, '').length < 3) {
      setFormError('Please enter a valid 3- or 4-digit CVV.');
      return;
    }

    setFormError('');
    const orderId = `SH-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderConfirmation({
      orderId,
      amount: totalCost,
      last4: cleanCard.slice(-4),
    });

    clearCart();
    setCardholder('');
    setCardNumber('');
    setExpiry('');
    setCvv('');
    goToStore();
  };

  return (
    <section className="payment-layout" aria-label="Payment Page">
      <div className="payment-summary">
        <div className="payment-top">
          <h2>Order Summary</h2>
          <button
            type="button"
            className="secondary-btn"
            onClick={goToStore}
          >
            ← Back to Shopping
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="empty-checkout">
            <p>No items in your cart right now.</p>
            <button type="button" className="add-btn" onClick={goToStore}>
              Return to Shopping
            </button>
          </div>
        ) : (
          <>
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
                    <p className="cart-price">
                      ${item.price} each · Subtotal: $
                      {(item.price * item.quantity).toFixed(2)}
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

            <div className="summary-total">
              <span>Total Amount</span>
              <strong>${totalCost.toFixed(2)}</strong>
            </div>
          </>
        )}
      </div>

      <form className="payment-form" onSubmit={handlePaymentSubmit}>
        <h2>Credit Card Payment</h2>

        <label className="field">
          <span>Cardholder Name</span>
          <input
            type="text"
            placeholder="Alex Morgan"
            value={cardholder}
            onChange={(e) => setCardholder(e.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Card Number</span>
          <input
            type="text"
            inputMode="numeric"
            placeholder="1234 5678 9012 3456"
            value={cardNumber}
            onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
            required
          />
        </label>

        <div className="field-row">
          <label className="field">
            <span>Expiry Date (MM/YY)</span>
            <input
              type="text"
              inputMode="numeric"
              placeholder="08/29"
              value={expiry}
              onChange={(e) => setExpiry(formatExpiry(e.target.value))}
              required
            />
          </label>

          <label className="field">
            <span>CVV</span>
            <input
              type="password"
              inputMode="numeric"
              placeholder="123"
              maxLength={4}
              value={cvv}
              onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
              required
            />
          </label>
        </div>

        {formError && (
          <p className="form-error" role="alert">
            {formError}
          </p>
        )}

        <button
          type="submit"
          className="proceed-btn"
          disabled={cart.length === 0}
        >
          Pay ${totalCost.toFixed(2)}
        </button>
      </form>
    </section>
  );
}