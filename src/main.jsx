import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

// Bootstrap 5 core CSS (required for all Bootstrap components/utilities)
import "bootstrap/dist/css/bootstrap.min.css";
// Bootstrap 5 bundled JS (includes Popper) — powers Navbar collapse, Dropdown,
// Modal, Carousel, Accordion, Collapse, etc. without any extra libraries.
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Our own global styles (design tokens, typography, resets)
import "./index.css";

import App from "./App.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <FavoritesProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </FavoritesProvider>
    </ErrorBoundary>
  </StrictMode>
);
