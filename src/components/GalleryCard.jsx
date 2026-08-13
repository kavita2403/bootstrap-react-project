import FavoriteButton from "./FavoriteButton.jsx";

// GalleryCard.jsx — single image tile for the Gallery grid, with a CSS-only
// hover-zoom effect, a caption reveal, and a favorite toggle. The image
// itself is a <button> (opens the lightbox); the favorite heart is a
// sibling button rather than nested inside it, since nested <button>s
// aren't valid HTML.
const GalleryCard = ({ id, image, caption, onSelect }) => {
  return (
    <div className="gallery-card">
      {id && <FavoriteButton item={{ id, title: caption, image }} />}
      <button type="button" className="gallery-card__trigger" onClick={onSelect} aria-label={`View ${caption} full-size`}>
        <img src={image} alt={caption} loading="lazy" />
        <span className="gallery-card__caption">{caption}</span>
      </button>
    </div>
  );
};

export default GalleryCard;
