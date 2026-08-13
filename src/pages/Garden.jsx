import { Link } from "react-router-dom";
import { images } from "../assets/images.js";
import "../css/rooms.css";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

const features = ["Green Lawn", "Flowers", "Trees", "Walking Path", "Water Fountain", "Outdoor Seating"];

const Garden = () => {
  useDocumentTitle("Garden");

  return (
    <>
      <header className="room-detail-hero">
        <div className="room-detail-hero__media" style={{ backgroundImage: `url(${images.rooms.gardenHero})` }} />
        <div className="room-detail-hero__scrim" />
        <div className="container room-detail-hero__content">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb room-detail-hero__breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item">Rooms</li>
              <li className="breadcrumb-item active" aria-current="page">Garden</li>
            </ol>
          </nav>
          <span className="badge room-detail-badge">Outdoor</span>
          <h1 className="room-detail-hero__title">The Garden</h1>
        </div>
      </header>

      <section className="room-detail-body">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <span className="eyebrow">Space Overview</span>
              <h2 className="section-heading">A loop path, a fountain, and somewhere to sit</h2>
              <p className="section-lede">
                The garden wraps the house on three sides, with a stone walking path that loops
                the full plot and passes a small water fountain near the seating area. Flower beds
                line the path in staggered bloom seasons, and a handful of mature trees near the
                boundary wall give the lawn dappled shade through the afternoon. It's built to be
                walked through daily, not just looked at from the living room window.
              </p>
            </div>
            <div className="col-lg-5">
              <span className="eyebrow">Garden Features</span>
              <ul className="list-group room-detail-feature-list mt-3">
                {features.map((feature) => (
                  <li className="list-group-item" key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Garden;
