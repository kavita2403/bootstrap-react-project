import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import RoomCard from "../components/RoomCard.jsx";
import { images } from "../assets/images.js";
import "../css/exterior.css";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import useModalA11y from "../hooks/useModalA11y.js";

const styles = [
  {
    key: "modern-villa",
    category: "Modern",
    title: "Modern Villa",
    image: images.exterior.modernVilla,
    description: "Flat rooflines, deep overhangs and a monochrome facade broken only by warm timber accents.",
    detail:
      "The Modern Villa elevation favors restraint: a single render color, hidden gutters, and a cantilevered upper floor that shades the terrace below. Landscaping stays low so the architecture stays the focus.",
  },
  {
    key: "glass-house",
    category: "Contemporary",
    title: "Glass House",
    image: images.exterior.glassHouse,
    description: "Floor-to-ceiling glazing on three sides, framed in slim black steel, dissolves the wall between garden and living room.",
    detail:
      "Double-glazed low-E panels keep the interior comfortable year-round while the steel grid reads almost like a drawing at night, when every room glows through the facade.",
  },
  {
    key: "luxury-mansion",
    category: "Classic",
    title: "Luxury Mansion",
    image: images.exterior.luxuryMansion,
    description: "A symmetrical stone facade, columned entry and a circular driveway set the tone before the front door opens.",
    detail:
      "Limestone cladding, a portico entrance and manicured hedging give this elevation a formal, established presence — built to feel like it's always been there.",
  },
  {
    key: "farm-house",
    category: "Rustic",
    title: "Farm House",
    image: images.exterior.farmHouse,
    description: "A pitched metal roof, board-and-batten siding and a wraparound porch built for slow evenings.",
    detail:
      "Reclaimed timber posts and a gravel path replace anything too polished — this elevation is designed to weather beautifully rather than stay pristine.",
  },
  {
    key: "wood-house",
    category: "Natural",
    title: "Wood House",
    image: images.exterior.woodHouse,
    description: "Charred timber cladding and a low-slung roofline let the house sit quietly inside a wooded plot.",
    detail:
      "The shou sugi ban finish needs almost no maintenance and darkens further with age, so the house only settles further into its site over time.",
  },
  {
    key: "mountain-house",
    category: "Alpine",
    title: "Mountain House",
    image: images.exterior.mountainHouse,
    description: "A steep A-frame roof sheds snow easily, with stone chimneys anchoring both ends of the plan.",
    detail:
      "Triple-glazed windows and a stone plinth handle the climate, while a covered entry keeps boots and gear out of the main living space.",
  },
];

const categories = ["All", ...new Set(styles.map((s) => s.category))];

const Exterior = () => {
  useDocumentTitle("Exterior");

  const [activeCategory, setActiveCategory] = useState("All");
  const [activeStyle, setActiveStyle] = useState(null);

  useModalA11y(Boolean(activeStyle), () => setActiveStyle(null));

  const filtered = useMemo(
    () => (activeCategory === "All" ? styles : styles.filter((s) => s.category === activeCategory)),
    [activeCategory]
  );

  return (
    <>
      <section className="page-header">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb page-header__breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Exterior</li>
            </ol>
          </nav>
          <span className="eyebrow">Exterior Styles</span>
          <h1 className="page-header__title">Six ways to arrive home</h1>
          <p className="section-lede">
            The same floor plan, six different faces. Pick a direction and picture the entrance,
            the roofline, the first impression from the street.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          {/* Bootstrap Button Group — category filter */}
          <div className="btn-group exterior-filter" role="group" aria-label="Filter exterior styles by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`btn ${activeCategory === category ? "btn-brass-solid" : "btn-outline-ink-flat"}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="row g-4 mt-1">
            {filtered.map((style) => (
              <div className="col-sm-6 col-lg-4" key={style.key}>
                <RoomCard
                  id={`exterior-${style.key}`}
                  image={style.image}
                  title={style.title}
                  description={style.description}
                  ctaLabel="Read More"
                  onExplore={() => setActiveStyle(style)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detail modal — Bootstrap Modal, controlled via React state */}
      <div
        className={`modal fade exterior-modal ${activeStyle ? "show d-block" : ""}`}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-hidden={!activeStyle}
      >
        {activeStyle && (
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <img src={activeStyle.image} alt={activeStyle.title} className="exterior-modal__image" />
              <div className="modal-body">
                <span className="badge exterior-modal__badge">{activeStyle.category}</span>
                <h3 className="mt-2">{activeStyle.title}</h3>
                <p className="text-stone">{activeStyle.detail}</p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-outline-ink" onClick={() => setActiveStyle(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      {activeStyle && <div className="modal-backdrop fade show" onClick={() => setActiveStyle(null)} />}
    </>
  );
};

export default Exterior;
