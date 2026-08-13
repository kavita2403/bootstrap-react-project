import { Link } from "react-router-dom";
import { images } from "../assets/images.js";
import "../css/rooms.css";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

const features = ["Luxury Bathtub", "Rain Shower", "Mirror", "Storage", "Premium Tiles"];

const Bathroom = () => {
  useDocumentTitle("Bathroom");

  return (
    <>
      <header className="room-detail-hero">
        <div className="room-detail-hero__media" style={{ backgroundImage: `url(${images.rooms.bathroomHero})` }} />
        <div className="room-detail-hero__scrim" />
        <div className="container room-detail-hero__content">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb room-detail-hero__breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/interior">Interior</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Bathroom</li>
            </ol>
          </nav>
          <span className="badge room-detail-badge">Interior · Upper Floor</span>
          <h1 className="room-detail-hero__title">The Bathroom</h1>
        </div>
      </header>

      <section className="room-detail-body">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <span className="eyebrow">Room Overview</span>
              <h2 className="section-heading">Stone, steam, and a freestanding tub</h2>
              <p className="section-lede">
                Large-format stone tiles run wall to floor without a single trim strip, so the
                whole room reads as one continuous surface. A freestanding tub sits beneath the
                window, and a separate rain shower behind a frameless glass panel keeps the wet
                and dry zones distinct. Backlit mirror panels double as a soft secondary light
                source in the evening.
              </p>
            </div>
            <div className="col-lg-5">
              <span className="eyebrow">Room Features</span>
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

export default Bathroom;
