import { useEffect } from "react";
import { createPortal } from "react-dom";
import styles from "./ImageLightbox.module.css";

interface Props {
  src: string | null;
  onClose: () => void;
}

export const ImageLightbox = ({ src, onClose }: Props) => {
  useEffect(() => {
    if (!src) return;

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [src, onClose]);

  if (!src) return null;

  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <button
        className={styles.closeBtn}
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close image preview"
      >
        ×
      </button>
      <div className={styles.imageWrapper} onClick={(e) => e.stopPropagation()}>
        <img src={src} className={styles.image} />
      </div>
    </div>,
    document.body
  );
};
