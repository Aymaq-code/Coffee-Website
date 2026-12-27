import { Link } from "react-router-dom";
import { useCoffee } from "../context/CoffeeContext";

export default function HomeMostLoved({ registerOnce }) {
  const { menus } = useCoffee();

  const featured = menus.slice(0, 3);
  return (
    <>
      {featured.length > 0 && (
        <section className="home__featured" ref={registerOnce}>
          <div className="home__featured-heading">
            <div>
              <span className="home__section-label home__reveal home__reveal--1">
                Most loved
              </span>
              <h2 className="home__reveal home__reveal--2">House favourites</h2>
            </div>
            <Link
              to="/menu"
              className="home__text-link home__reveal home__reveal--3">
              View full menu <span>↗</span>
            </Link>
          </div>
          <div className="home__featured-grid">
            {featured.map((coffee, index) => (
              <article
                className={`home__coffee-card home__reveal home__reveal--card-${index + 1}`}
                key={coffee.id}>
                <div className="home__coffee-image">
                  <img
                    src={coffee.image}
                    alt={coffee.coffeeName}
                    loading="lazy"
                  />
                </div>
                <div className="home__coffee-meta">
                  <div>
                    <h3>{coffee.coffeeName}</h3>
                    <p>{coffee.origin}</p>
                  </div>
                  <strong>${coffee.price.toFixed(2)}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
