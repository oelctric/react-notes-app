import { useEffect } from "react";

// Closes a modal on Escape or on a press on its overlay (the element with the
// "modal" class). The listeners only exist while the modal is open.
export function useModalClose(isOpen, onClose, onEscape = onClose) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (evt) => {
      if (evt.key === "Escape") onEscape();
    };

    const handleOverlay = (evt) => {
      // An offset past clientWidth means the press was on the overlay's scrollbar
      const isOverlay = evt.target.classList.contains("modal");
      if (isOverlay && evt.button === 0 && evt.offsetX < evt.target.clientWidth) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("mousedown", handleOverlay);

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("mousedown", handleOverlay);
    };
  }, [isOpen, onClose, onEscape]);
}
