import { SHOES } from '../data/shoes';
import { useCart } from '../context/CartContext';

export default function ShoeCatalog() {
  const { addToCart } = useCart();

  return (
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
            onClick={() => addToCart(shoe)}
          >
            Add to Cart
          </button>
        </article>
      ))}
    </section>
  );
}