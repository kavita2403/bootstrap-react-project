import { Link } from "react-router-dom";
import "../css/footer.css";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Exterior", to: "/exterior" },
  { label: "Interior", to: "/interior" },
  { label: "Gallery", to: "/gallery" },
  { label: "Budget", to: "/budget" },
  { label: "Contact", to: "/contact" },
];

const roomLinks = [
  { label: "Living Room", to: "/rooms/living-room" },
  { label: "Kitchen", to: "/rooms/kitchen" },
  { label: "Bedroom", to: "/rooms/bedroom" },
  { label: "Bathroom", to: "/rooms/bathroom" },
  { label: "Garden", to: "/rooms/garden" },
  { label: "Parking", to: "/rooms/parking" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="dream-footer">
      <div className="container">
        <div className="row gy-5">
          <div className="col-lg-4">
            <Link to="/" className="dream-footer__brand">
              <span className="dream-navbar__brand-mark dream-footer__brand-mark">MDH</span>
              <span>My Dream Home</span>
            </Link>
            <p className="dream-footer__blurb">
              A private residence portfolio — take a walk through every room, from the front gate
              to the garden fountain, before a single brick is laid.
            </p>
          </div>

          <div className="col-6 col-lg-2">
            <h3 className="dream-footer__heading">Quick Links</h3>
            <ul className="list-unstyled dream-footer__list">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <h3 className="dream-footer__heading">Rooms</h3>
            <ul className="list-unstyled dream-footer__list">
              {roomLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-4">
            <h3 className="dream-footer__heading">Get In Touch</h3>
            <ul className="list-unstyled dream-footer__list">
              <li>
                <a href="mailto:hello@mydreamhome.example">hello@mydreamhome.example</a>
              </li>
              <li>
                <a href="tel:+919876543210">+91 98765 43210</a>
              </li>
              <li className="dream-footer__address">
                Dream Villa Estate, Pune, Maharashtra, India
              </li>
            </ul>
          </div>
        </div>

        <hr className="dream-footer__rule" />

        <div className="dream-footer__bottom">
          <p>&copy; {year} My Dream Home. All rights reserved.</p>
          <p className="dream-footer__credit">Designed as a portfolio concept — not a real listing.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
