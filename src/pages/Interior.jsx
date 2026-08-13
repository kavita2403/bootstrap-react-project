import { useState } from "react";
import { Link } from "react-router-dom";
import RoomCard from "../components/RoomCard.jsx";
import { images } from "../assets/images.js";
import "../css/interior.css";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import useModalA11y from "../hooks/useModalA11y.js";

const rooms = [
  {
    key: "living-room",
    title: "Living Room",
    image: images.interior.livingRoom,
    description: "The social heart of the house — a double-height space built around the fireplace.",
    to: "/rooms/living-room",
  },
  {
    key: "kitchen",
    title: "Kitchen",
    image: images.interior.kitchen,
    description: "An island counter, hidden storage and a coffee corner that gets the morning light.",
    to: "/rooms/kitchen",
  },
  {
    key: "bedroom",
    title: "Bedroom",
    image: images.interior.bedroom,
    description: "A king-size suite with a walk-in closet and a private balcony over the garden.",
    to: "/rooms/bedroom",
  },
  {
    key: "bathroom",
    title: "Bathroom",
    image: images.interior.bathroom,
    description: "A freestanding tub, rain shower and premium stone tile throughout.",
    to: "/rooms/bathroom",
  },
  {
    key: "dining-area",
    title: "Dining Area",
    image: images.interior.diningRoom,
    description: "An eight-seat table beneath a low-hung pendant, open to the kitchen on one side.",
    detail:
      "The dining area sits on a slightly raised timber platform, separating it from the kitchen without walls. A sliding door opens the whole wall onto the terrace for outdoor dinners.",
  },
  {
    key: "study-room",
    title: "Study Room",
    image: images.interior.studyRoom,
    description: "A quiet, book-lined room with a north-facing window and built-in shelving.",
    detail:
      "Acoustic paneling behind the shelving keeps the study noticeably quieter than the rest of the house — the one room built specifically for focus.",
  },
];

const Interior = () => {
  useDocumentTitle("Interior");

  const [activeRoom, setActiveRoom] = useState(null);

  useModalA11y(Boolean(activeRoom), () => setActiveRoom(null));

  return (
    <>
      <section className="page-header">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb page-header__breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Interior</li>
            </ol>
          </nav>
          <span className="eyebrow">Interior Spaces</span>
          <h1 className="page-header__title">Six rooms, one continuous story</h1>
          <p className="section-lede">
            Every interior room shares the same material language — white oak, limewashed walls,
            brass hardware — so the house reads as one idea, not six separate design briefs.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="row g-4">
            {rooms.map((room) => (
              <div className="col-sm-6 col-lg-4" key={room.key}>
                <RoomCard
                  id={`interior-${room.key}`}
                  image={room.image}
                  title={room.title}
                  description={room.description}
                  to={room.to}
                  ctaLabel={room.to ? "Explore Room" : "Read More"}
                  onExplore={room.to ? undefined : () => setActiveRoom(room)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div
        className={`modal fade exterior-modal ${activeRoom ? "show d-block" : ""}`}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-hidden={!activeRoom}
      >
        {activeRoom && (
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <img src={activeRoom.image} alt={activeRoom.title} className="exterior-modal__image" />
              <div className="modal-body">
                <h3>{activeRoom.title}</h3>
                <p className="text-stone">{activeRoom.detail}</p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-outline-ink" onClick={() => setActiveRoom(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      {activeRoom && <div className="modal-backdrop fade show" onClick={() => setActiveRoom(null)} />}
    </>
  );
};

export default Interior;
