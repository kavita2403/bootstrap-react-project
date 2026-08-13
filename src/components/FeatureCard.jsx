// FeatureCard.jsx — small reusable card used in the About section grid
// (and anywhere else a short "value pillar" needs to be shown).
const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="card feature-card h-100">
      <div className="card-body">
        <div className="feature-card__icon" aria-hidden="true">
          {icon}
        </div>
        <h3 className="feature-card__title">{title}</h3>
        <p className="feature-card__desc">{description}</p>
      </div>
    </div>
  );
};

export default FeatureCard;
