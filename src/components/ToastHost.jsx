import { useEffect } from "react";
import { useFavorites } from "../context/FavoritesContext.jsx";
import "../css/toast.css";

// ToastHost — renders a single Bootstrap Toast in the bottom-right corner
// whenever FavoritesContext reports a change, then auto-dismisses it.
// Mounted once near the root (see App.jsx) so it works from any page.
const ToastHost = () => {
  const { toast, clearToast } = useFavorites();

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(clearToast, 3200);
    return () => clearTimeout(timer);
  }, [toast, clearToast]);

  return (
    <div className="toast-container position-fixed bottom-0 end-0 p-3 mdh-toast-container" aria-live="polite" aria-atomic="true">
      {toast && (
        <div className="toast show mdh-toast" role="status">
          <div className="toast-body">
            <span className="mdh-toast__icon" aria-hidden="true">&#9825;</span>
            {toast.message}
            <button type="button" className="btn-close btn-close-white mdh-toast__close" onClick={clearToast} aria-label="Dismiss" />
          </div>
        </div>
      )}
    </div>
  );
};

export default ToastHost;
