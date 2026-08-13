import { useFavorites } from "../context/FavoritesContext.jsx";
import "../css/favorite-button.css";

// FavoriteButton — a small heart toggle dropped onto RoomCard/GalleryCard.
// `item` needs a stable unique `id`, a `title`, and an `image` so the
// Favorites page can render it later.
const FavoriteButton = ({ item, className = "" }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(item.id);

  return (
    <button
      type="button"
      className={`favorite-button ${active ? "favorite-button--active" : ""} ${className}`}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(item);
      }}
      aria-pressed={active}
      aria-label={active ? `Remove ${item.title} from favorites` : `Save ${item.title} to favorites`}
      title={active ? "Remove from favorites" : "Save to favorites"}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.7">
        <path d="M12 20.5s-7.5-4.6-10-9.4C.4 7.4 2.4 4 6 4c2 0 3.6 1.1 4.5 2.8L12 8.5l1.5-1.7C14.4 5.1 16 4 18 4c3.6 0 5.6 3.4 4 7.1-2.5 4.8-10 9.4-10 9.4Z" strokeLinejoin="round" />
      </svg>
    </button>
  );
};

export default FavoriteButton;
