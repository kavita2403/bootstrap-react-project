import { Link } from "react-router-dom";
import { images } from "../assets/images.js";
import "../css/rooms.css";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

const features = ["Luxury Garage", "2 Car Parking", "Bike Parking", "Automatic Gate", "EV Charging Station"];

const Parking = () => {
  useDocumentTitle("Parking");

  return (
    <>
      <header className="room-detail-hero">
        <div className="room-detail-hero__media" style={{ backgroundImage: `url(${images.rooms.parkingHero})` }} />
        <div className="room-detail-hero__scrim" />
        <div className="container room-detail-hero__content">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb room-detail-hero__breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item">Rooms</li>
              <li className="breadcrumb-item active" aria-current="page">Parking</li>
            </ol>
          </nav>
          <span className="badge room-detail-badge">Outdoor</span>
          <h1 className="room-detail-hero__title">Parking &amp; Garage</h1>
        </div>
      </header>

      <section className="room-detail-body">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <span className="eyebrow">Space Overview</span>
              <h2 className="section-heading">Covered parking, sorted before you arrive</h2>
              <p className="section-lede">
                A two-car garage sits beside a covered bike rack, both reached through an
                automatic sliding gate that opens on approach. An EV charging point is built into
                the garage wall, wired for a home solar setup if one gets added later. The
                driveway is finished in the same stone as the entry path, so the arrival sequence
                feels considered rather than purely functional.
              </p>
            </div>
            <div className="col-lg-5">
              <span className="eyebrow">Parking Features</span>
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

export default Parking;
