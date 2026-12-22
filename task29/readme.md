# ReactJS Context API — Shoe Store Payment Flow

Extends the online shoe store with React's Context API (`CartContext`) so cart items, quantities, totals, and checkout navigation are shared across the storefront and payment page.

## Features
- **Cart Context (`src/context/CartContext.jsx`):** Centralizes `addToCart`, `decreaseQuantity`, `removeFromCart`, `clearCart`, `goToPayment`, and `goToStore`.
- **Proceed to Payment:** Button inside `CartSidebar` switches to the payment view when items are present.
- **Payment Page (`src/components/PaymentPage.jsx`):** Displays live cart contents from Context, supports `+` / `-` / remove adjustments before paying, includes a **Back to Shopping** button, and validates a credit card payment form.

## Setup & Run
1. Install dependencies:
   ```bash
   npm install