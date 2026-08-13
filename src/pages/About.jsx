import { Link } from "react-router-dom";
import { images } from "../assets/images.js";
import FeatureCard from "../components/FeatureCard.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import "../css/about.css";

// Small hand-drawn line icons (inline SVG, no icon library) for the four
// value-pillar cards below.
const icons = {
  living: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 11.5 12 4l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 10v9.5a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  design: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <path d="M3.5 9h17M9 20.5V9" />
    </svg>
  ),
  nature: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 21c0-6 4-8 4-13a4 4 0 0 0-8 0c0 5 4 7 4 13Z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 12v9" strokeLinecap="round" />
    </svg>
  ),
  smart: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="3.2" />
      <path
        d="M12 3v2.4M12 18.6V21M21 12h-2.4M5.4 12H3M18.2 5.8l-1.7 1.7M7.5 16.5l-1.7 1.7M18.2 18.2l-1.7-1.7M7.5 7.5 5.8 5.8"
        strokeLinecap="round"
      />
    </svg>
  ),
};

const pillars = [
  { icon: icons.living, title: "Luxury Living", description: "Every room is composed around comfort — considered materials, warm light and generous space to breathe." },
  { icon: icons.design, title: "Modern Design", description: "Clean architectural lines and an honest material palette keep the house feeling calm, not staged." },
  { icon: icons.nature, title: "Nature Friendly", description: "Large openings, courtyard gardens and cross-ventilation bring the outdoors into daily life." },
  { icon: icons.smart, title: "Smart Lifestyle", description: "Quiet automation for lighting, climate and security — technology that stays out of the way." },
];

// About.jsx — its own route (/about), matching every other section of the
// site instead of living inside Home as a scroll-to section.
const About = () => {
  useDocumentTitle("About");

  return (
    <>
      <section className="page-header">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb page-header__breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item active" aria-current="page">About</li>
            </ol>
          </nav>
          <span className="eyebrow">About The House</span>
          <h1 className="page-header__title">A home designed around how we actually live</h1>
          <p className="section-lede">
            My Dream Home began as a single question: what if every room earned its place?
          </p>
        </div>
      </section>

      <section className="section about">
        <div className="container">
          <div className="row align-items-center g-5">
            {/* Left: large signature-framed image */}
            <div className="col-lg-5">
              <div className="blueprint-frame animate-rise">
                <div className="blueprint-media about__media">
                  <img src={images.aboutHouse} alt="Courtyard view of My Dream Home showing its warm materials and greenery" loading="lazy" />
                </div>
              </div>
            </div>

            {/* Right: description + pillar cards */}
            <div className="col-lg-7">
              <span className="eyebrow">The Idea</span>
              <h2 className="section-heading">Built for slow mornings, not showrooms</h2>
              <p className="section-lede">
                The result is a villa built for slow mornings and long dinners — honest materials,
                deep eaves, and a garden that walks in through every window. It's a house that gets
                quieter the longer you're in it.
              </p>

              <div className="row g-3 mt-2">
                {pillars.map((pillar) => (
                  <div className="col-sm-6" key={pillar.title}>
                    <FeatureCard {...pillar} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
