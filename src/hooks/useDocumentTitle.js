import { useEffect } from "react";

// useDocumentTitle — sets the browser tab title for the page that calls it,
// and restores the previous title on unmount. Keeps SEO/UX correct without
// pulling in react-helmet for a single-purpose need.
export default function useDocumentTitle(title) {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} | My Dream Home` : "My Dream Home";
    return () => {
      document.title = previous;
    };
  }, [title]);
}
