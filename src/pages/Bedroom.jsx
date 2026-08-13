import { Link } from "react-router-dom";
import { images } from "../assets/images.js";
import "../css/rooms.css";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

const features = ["King Size Bed", "Walk-in Closet", "Balcony", "TV Unit", "Reading Corner", "Night Lighting"];

const Bedroom = () => {
  useDocumentTitle("Bedroom");

  return (
    <>
      <header className="room-detail-hero">
        <div className="room-detail-hero__media" style={{ backgroundImage: `url(${images.rooms.bedroomHero})` }} />
        <div className="room-detail-hero__scrim" />
        <div className="container room-detail-hero__content">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb room-detail-hero__breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/interior">Interior</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Bedroom</li>
            </ol>
          </nav>
          <span className="badge room-detail-badge">Interior · Upper Floor</span>
          <h1 className="room-detail-hero__title">The Bedroom</h1>
        </div>
      </header>

      <section className="room-detail-body">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <span className="eyebrow">Room Overview</span>
              <h2 className="section-heading">A private suite, one step from the balcony</h2>
              <p className="section-lede">
                The primary suite sits at the quiet end of the upper floor, away from the stairs
                and street-facing rooms. A walk-in closet separates the sleeping area from the
                bathroom, and a small reading corner by the balcony door catches the last light of
                the evening. Dimmable, warm-toned fixtures replace any single bright overhead
                light, so the room never feels clinical after dark.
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

export default Bedroom;
