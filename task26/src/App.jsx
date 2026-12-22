import Card from './components/Card';
import { CARDS_DATA } from './data/cardsData';

export default function App() {
  return (
    <main className="page">
      <header className="page-header">
        <h1>All the cards are here.</h1>
      </header>

      <section className="cards-grid" aria-label="Cards Gallery">
        {CARDS_DATA.map((card) => (
          <Card
            key={card.id}
            title={card.title}
            description={card.description}
            image={card.image}
            gradientFrom={card.gradientFrom}
            gradientTo={card.gradientTo}
          />
        ))}
      </section>
    </main>
  );
}