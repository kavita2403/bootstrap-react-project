import { useState } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import { images } from "../assets/images.js";
import "../css/home.css";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

// Signature spaces shown in the home page carousel.
const signatureSpaces = [
  { image: images.rooms.livingRoomHero, title: "The Living Room", copy: "Double-height ceilings and a fireplace that anchors the whole ground floor." },
  { image: images.exterior.glassHouse, title: "The Glass Facade", copy: "Floor-to-ceiling glazing blurs the line between the garden and the great room." },
  { image: images.rooms.gardenHero, title: "The Garden", copy: "A quiet courtyard with a stone fountain and a path that loops the whole plot." },
];

const faqs = [
  {
    q: "Is this a real property for sale?",
    a: "No — My Dream Home is a design portfolio concept, built to explore how a luxury villa could look and feel room by room, not an active real-estate listing.",
  },
  {
    q: "Can I get a similar layout built?",
    a: "The Contact page is the best way to start that conversation — share your plot size, budget range and the rooms that matter most to you.",
  },
  {
    q: "Where do the budget figures come from?",
    a: "The Budget page breaks down an indicative cost split across land, construction, interiors, furniture, garden and parking so you can see how a project like this is typically weighted.",
  },
];

const Home = () => {
  useDocumentTitle("Home");

  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <>
      <Hero />

      {/* Signature Spaces — Bootstrap Carousel */}
      <section id="signature-spaces" className="section section--tight bg-linen-deep">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <span className="eyebrow">Signature Spaces</span>
              <h2 className="section-heading">A short walk through the house</h2>
            </div>
          </div>

          <div id="signatureCarousel" className="carousel slide signature-carousel mt-4" data-bs-ride="carousel">
            <div className="carousel-inner">
              {signatureSpaces.map((space, index) => (
                <div className={`carousel-item ${index === 0 ? "active" : ""}`} key={space.title}>
                  <div
                    className="signature-carousel__slide"
                    style={{ backgroundImage: `url(${space.image})` }}
                  >
                    <div className="signature-carousel__caption">
                      <h3>{space.title}</h3>
                      <p>{space.copy}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#signatureCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon" aria-hidden="true" />
              <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#signatureCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon" aria-hidden="true" />
              <span className="visually-hidden">Next</span>
            </button>
            <div className="carousel-indicators signature-carousel__indicators">
              {signatureSpaces.map((space, index) => (
                <button
                  key={space.title}
                  type="button"
                  data-bs-target="#signatureCarousel"
                  data-bs-slide-to={index}
                  className={index === 0 ? "active" : ""}
                  aria-label={space.title}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick-link strip to every wing of the house */}
      <section className="section section--tight">
        <div className="container">
          <span className="eyebrow">Explore</span>
          <h2 className="section-heading">Every wing, one click away</h2>

          <div className="row g-3 mt-3">
            {[
              { to: "/exterior", label: "Exterior", badge: "6 styles" },
              { to: "/interior", label: "Interior", badge: "6 rooms" },
              { to: "/gallery", label: "Gallery", badge: "Full album" },
              { to: "/budget", label: "Budget", badge: "Cost plan" },
            ].map((item) => (
              <div className="col-6 col-md-3" key={item.to}>
                <Link to={item.to} className="home-quicklink">
                  <span className="badge home-quicklink__badge">{item.badge}</span>
                  <span className="home-quicklink__label">{item.label}</span>
                  <span className="home-quicklink__arrow" aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ — Bootstrap Accordion */}
      <section className="section section--tight bg-linen-deep">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <span className="eyebrow">Good To Know</span>
              <h2 className="section-heading">Frequently asked questions</h2>

              <div className="accordion home-faq mt-4" id="homeFaq">
                {faqs.map((item, index) => (
                  <div className="accordion-item" key={item.q}>
                    <h3 className="accordion-header">
                      <button
                        className={`accordion-button ${activeFaq === index ? "" : "collapsed"}`}
                        type="button"
                        onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
                      >
                        {item.q}
                      </button>
                    </h3>
                    <div className={`accordion-collapse collapse ${activeFaq === index ? "show" : ""}`}>
                      <div className="accordion-body">{item.a}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section section--tight bg-ink home-cta">
        <div className="container text-center">
          <span className="eyebrow eyebrow--light justify-content-center">Ready When You Are</span>
          <h2 className="section-heading home-cta__title">Let's talk about your dream home</h2>
          <div className="home-cta__actions">
            <Link to="/contact" className="btn-brass">Contact Me</Link>
            <Link to="/gallery" className="btn-outline-light">View Gallery</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
