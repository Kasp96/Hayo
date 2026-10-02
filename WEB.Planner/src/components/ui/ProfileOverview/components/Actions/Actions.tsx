import styles from "./Actions.module.css";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { DragControls } from "framer-motion";

interface Props {
  handleClose: () => void;
  controls: DragControls;
}

export const Actions = ({ handleClose, controls }: Props) => {
  return (
    <>
      <div
        className={styles.handle}
        onPointerDown={(e) => {
          controls.start(e);
        }}
      />
      <button
        className={styles.closeBtn}
        onClick={handleClose}
        aria-label="Close"
      >
        <FontAwesomeIcon icon={faXmark} />
      </button>
    </>
  );
};
