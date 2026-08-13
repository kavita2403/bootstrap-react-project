import { Link } from "react-router-dom";
import { images } from "../assets/images.js";
import "../css/hero.css";

// Hero — full-screen introduction on the Home page. Pulls the visitor
// straight into the house with a full-bleed photo, then hands them two
// clear next steps (see the whole home, or get in touch).
const Hero = () => {
  return (
    <header className="dream-hero">
      <div
        className="dream-hero__media"
        style={{ backgroundImage: `url(${images.heroVilla})` }}
        role="img"
        aria-label="Exterior of My Dream Home villa at dusk"
      />
      <div className="dream-hero__scrim" />

      <div className="container dream-hero__content">
        <span className="eyebrow eyebrow--light animate-rise">A Private Residence</span>
        <h1 className="dream-hero__title animate-rise-delay-1">My Dream Home</h1>
        <p className="dream-hero__subtitle animate-rise-delay-1">Where Luxury Meets Comfort</p>

        <div className="dream-hero__actions animate-rise-delay-2">
          <Link to="/exterior" className="btn-brass">
            Explore Home
          </Link>
          <Link to="/contact" className="btn-outline-light">
            Contact Me
          </Link>
        </div>
      </div>

      <a href="#signature-spaces" className="dream-hero__scroll-cue" aria-label="Scroll down">
        <span />
      </a>
    </header>
  );
};

export default Hero;
