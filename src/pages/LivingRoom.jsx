import { Link } from "react-router-dom";
import { images } from "../assets/images.js";
import "../css/rooms.css";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

const features = ["Luxury Sofa", "LED TV", "Wood Flooring", "Fireplace", "Indoor Plants", "Large Windows"];

const LivingRoom = () => {
  useDocumentTitle("Living Room");

  return (
    <>
      <header className="room-detail-hero">
        <div className="room-detail-hero__media" style={{ backgroundImage: `url(${images.rooms.livingRoomHero})` }} />
        <div className="room-detail-hero__scrim" />
        <div className="container room-detail-hero__content">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb room-detail-hero__breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/interior">Interior</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Living Room</li>
            </ol>
          </nav>
          <span className="badge room-detail-badge">Interior · Ground Floor</span>
          <h1 className="room-detail-hero__title">The Living Room</h1>
        </div>
      </header>

      <section className="room-detail-body">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <span className="eyebrow">Room Overview</span>
              <h2 className="section-heading">Built around the fireplace, open to the garden</h2>
              <p className="section-lede">
                The living room runs the full depth of the house, so afternoon light reaches the
                back wall by mid-morning. A limestone fireplace anchors the seating cluster, while
                a wide sliding door disappears entirely into the wall to open the room onto the
                terrace during warmer months. Wood flooring runs continuously from the entry hall,
                and a single large indoor plant softens the corner by the window.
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

export default LivingRoom;
