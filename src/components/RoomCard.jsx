import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton.jsx";
import "../css/rooms.css";

// RoomCard.jsx — reusable card for the Exterior and Interior grids.
// Renders an image, title, short description, an optional favorite toggle,
// and a call-to-action button that either links to a dedicated page
// (Rooms) or opens a detail modal (Exterior styles, Dining/Study).
const RoomCard = ({ id, image, title, description, to, onExplore, ctaLabel = "Read More" }) => {
  return (
    <div className="card room-card h-100">
      <div className="room-card__media">
        {id && <FavoriteButton item={{ id, title, image }} />}
        <img src={image} alt={title} loading="lazy" />
      </div>
      <div className="card-body">
        <h3 className="room-card__title">{title}</h3>
        <p className="room-card__desc">{description}</p>
        {to ? (
          <Link to={to} className="room-card__cta">
            {ctaLabel}
            <span aria-hidden="true">&rarr;</span>
          </Link>
        ) : null}
        {onExplore ? (
          <button type="button" className="room-card__cta room-card__cta--button" onClick={onExplore}>
            {ctaLabel}
            <span aria-hidden="true">&rarr;</span>
          </button>
        ) : null}
      </div>
    </div>
  );
};

export default RoomCard;
