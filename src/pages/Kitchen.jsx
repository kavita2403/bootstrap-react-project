import { Link } from "react-router-dom";
import { images } from "../assets/images.js";
import "../css/rooms.css";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

const features = ["Island Counter", "Storage Cabinets", "Dining Space", "Microwave", "Oven", "Coffee Corner"];

const Kitchen = () => {
  useDocumentTitle("Kitchen");

  return (
    <>
      <header className="room-detail-hero">
        <div className="room-detail-hero__media" style={{ backgroundImage: `url(${images.rooms.kitchenHero})` }} />
        <div className="room-detail-hero__scrim" />
        <div className="container room-detail-hero__content">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb room-detail-hero__breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/interior">Interior</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Kitchen</li>
            </ol>
          </nav>
          <span className="badge room-detail-badge">Interior · Ground Floor</span>
          <h1 className="room-detail-hero__title">The Kitchen</h1>
        </div>
      </header>

      <section className="room-detail-body">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <span className="eyebrow">Room Overview</span>
              <h2 className="section-heading">A working kitchen that still feels like a room</h2>
              <p className="section-lede">
                A honed-stone island doubles as prep space and breakfast counter, with the cooktop
                built into it so whoever's cooking still faces the room. Storage runs floor to
                ceiling along the back wall, leaving the island and dining edge completely clear.
                A small coffee corner near the window catches first light — the one spot in the
                kitchen built for a single quiet moment before the day starts.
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

export default Kitchen;
