import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import "./css/responsive.css";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ToastHost from "./components/ToastHost.jsx";

// Every page is code-split with React.lazy so the initial bundle only
// includes what the Home page needs; the rest downloads on navigation.
const Home = lazy(() => import("./pages/Home.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Exterior = lazy(() => import("./pages/Exterior.jsx"));
const Interior = lazy(() => import("./pages/Interior.jsx"));
const LivingRoom = lazy(() => import("./pages/LivingRoom.jsx"));
const Kitchen = lazy(() => import("./pages/Kitchen.jsx"));
const Bedroom = lazy(() => import("./pages/Bedroom.jsx"));
const Bathroom = lazy(() => import("./pages/Bathroom.jsx"));
const Garden = lazy(() => import("./pages/Garden.jsx"));
const Parking = lazy(() => import("./pages/Parking.jsx"));
const Budget = lazy(() => import("./pages/Budget.jsx"));
const Gallery = lazy(() => import("./pages/Gallery.jsx"));
const Favorites = lazy(() => import("./pages/Favorites.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

// Minimal, brand-colored loading state shown while a lazy page chunk
// downloads. Kept intentionally simple — this is on screen for a fraction
// of a second on a reasonable connection.
const RouteFallback = () => (
  <div className="route-fallback" role="status" aria-live="polite">
    <span className="spinner-border" aria-hidden="true" />
    <span className="visually-hidden">Loading…</span>
  </div>
);

// App.jsx — top-level route map. Navbar and Footer are rendered on every
// page; the routed page content swaps in between them.
function App() {
  return (
    <>
      <Navbar />
      <main>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/exterior" element={<Exterior />} />
            <Route path="/interior" element={<Interior />} />
            <Route path="/rooms/living-room" element={<LivingRoom />} />
            <Route path="/rooms/kitchen" element={<Kitchen />} />
            <Route path="/rooms/bedroom" element={<Bedroom />} />
            <Route path="/rooms/bathroom" element={<Bathroom />} />
            <Route path="/rooms/garden" element={<Garden />} />
            <Route path="/rooms/parking" element={<Parking />} />
            <Route path="/budget" element={<Budget />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <ToastHost />
    </>
  );
}

export default App;
