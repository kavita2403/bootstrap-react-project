import { useEffect } from "react";

// useModalA11y — small shared behavior for the site's hand-rolled Bootstrap
// modals (Exterior style detail, Interior room detail, Gallery lightbox):
//  - closes the modal on Escape
//  - locks background scroll while a modal is open
//  - returns focus to whatever triggered the modal when it closes
// This keeps every modal on the site keyboard- and screen-reader-friendly
// without pulling in a separate dialog library.
export default function useModalA11y(isOpen, onClose) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [isOpen, onClose]);
}
