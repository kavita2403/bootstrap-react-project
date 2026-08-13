import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";
import "../css/navbar.css";

// Rooms dropdown data lives here so both desktop and mobile menus render
// from the same source of truth.
const roomLinks = [
  { label: "Living Room", to: "/rooms/living-room" },
  { label: "Kitchen", to: "/rooms/kitchen" },
  { label: "Bedroom", to: "/rooms/bedroom" },
  { label: "Bathroom", to: "/rooms/bathroom" },
  { label: "Garden", to: "/rooms/garden" },
  { label: "Parking", to: "/rooms/parking" },
];

const Navbar = () => {
  // Tracks scroll position so the navbar can pick up a solid/glass
  // background once the user leaves the top of the page (sticky + shrink).
  const [isScrolled, setIsScrolled] = useState(false);
  // Controls the Bootstrap mobile collapse manually via className, so the
  // menu closes itself after a link is tapped on small screens.
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { count } = useFavorites();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav className={`navbar navbar-expand-lg dream-navbar ${isScrolled ? "dream-navbar--scrolled" : ""}`}>
      <div className="container">
        <NavLink to="/" className="dream-navbar__brand">
          <span className="dream-navbar__brand-mark">MDH</span>
          <span className="dream-navbar__brand-text">
            My Dream Home
          </span>
        </NavLink>

        <div className="dream-navbar__utility">
          <ThemeToggle />

          <button
            className={`navbar-toggler dream-navbar__toggler ${isOpen ? "collapsed" : ""}`}
            type="button"
            aria-controls="mainNav"
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <span className="dream-navbar__toggler-bar" />
            <span className="dream-navbar__toggler-bar" />
            <span className="dream-navbar__toggler-bar" />
          </button>
        </div>

        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`} id="mainNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            <li className="nav-item">
              <NavLink to="/" end className="nav-link">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about" className="nav-link">
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/exterior" className="nav-link">
                Exterior
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/interior" className="nav-link">
                Interior
              </NavLink>
            </li>

            {/* Rooms — Bootstrap dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="roomsDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Rooms
              </a>
              <ul className="dropdown-menu dream-navbar__dropdown" aria-labelledby="roomsDropdown">
                {roomLinks.map((room) => (
                  <li key={room.to}>
                    <NavLink to={room.to} className="dropdown-item">
                      {room.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>

            <li className="nav-item">
              <NavLink to="/gallery" className="nav-link">
                Gallery
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/budget" className="nav-link">
                Budget
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/favorites" className="nav-link dream-navbar__favorites">
                Favorites
                {count > 0 && <span className="badge dream-navbar__favorites-badge">{count}</span>}
              </NavLink>
            </li>
            <li className="nav-item ms-lg-3">
              <NavLink to="/contact" className="nav-link dream-navbar__cta">
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
