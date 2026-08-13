import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import "../css/not-found.css";

// NotFound.jsx — catch-all route (path="*") for any URL that doesn't match
// a real page, so visitors get a real page instead of a blank screen.
const NotFound = () => {
  useDocumentTitle("Page Not Found");

  return (
    <section className="not-found">
      <div className="container text-center">
        <span className="eyebrow justify-content-center">404</span>
        <h1 className="not-found__title">This room isn't in the house</h1>
        <p className="section-lede mx-auto">
          The page you're looking for doesn't exist, or the link may be out of date. Try one of
          these instead:
        </p>
        <div className="not-found__actions">
          <Link to="/" className="btn-brass">Back Home</Link>
          <Link to="/gallery" className="btn-outline-ink">View Gallery</Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
