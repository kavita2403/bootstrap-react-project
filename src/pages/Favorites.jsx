import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import FavoriteButton from "../components/FavoriteButton.jsx";
import "../css/favorites.css";

// Favorites.jsx — everything the visitor has saved across the site (Exterior
// styles, Interior rooms, Gallery shots), pulled straight from
// FavoritesContext/localStorage. This is the payoff for the heart button on
// every card: a real "shortlist" page, the same pattern a rental or
// real-estate listing site would ship.
const Favorites = () => {
  useDocumentTitle("Favorites");
  const { favorites } = useFavorites();

  return (
    <>
      <section className="page-header">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb page-header__breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Favorites</li>
            </ol>
          </nav>
          <span className="eyebrow">Your Shortlist</span>
          <h1 className="page-header__title">Everything you've saved</h1>
          <p className="section-lede">
            Tap the heart on any exterior style, room, or gallery photo to save it here — it stays
            saved in this browser even after you close the tab.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          {favorites.length === 0 ? (
            <div className="favorites-empty">
              <span className="favorites-empty__icon" aria-hidden="true">&#9825;</span>
              <h2 className="favorites-empty__title">No favorites yet</h2>
              <p className="section-lede mx-auto">
                Browse the Exterior styles, Interior rooms, or Gallery and tap the heart on
                anything you like the look of.
              </p>
              <div className="favorites-empty__actions">
                <Link to="/exterior" className="btn-brass">Browse Exterior</Link>
                <Link to="/gallery" className="btn-outline-ink">Browse Gallery</Link>
              </div>
            </div>
          ) : (
            <div className="row g-4">
              {favorites.map((item) => (
                <div className="col-sm-6 col-lg-4" key={item.id}>
                  <div className="card favorites-card h-100">
                    <div className="favorites-card__media">
                      <FavoriteButton item={item} />
                      <img src={item.image} alt={item.title} loading="lazy" />
                    </div>
                    <div className="card-body">
                      <h3 className="favorites-card__title">{item.title}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Favorites;
