import React, { useRef } from "react";
import styles from "./AttachmentMenu.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImage, faFilm } from "@fortawesome/free-solid-svg-icons";

interface Props {
  onImageSelected: (file: File) => Promise<void>;
  onClose: () => void;
}

export const AttachmentMenu = ({ onImageSelected, onClose }: Props) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handlePickImage = () => {
    inputRef.current?.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    onImageSelected(file);
    onClose();
    e.target.value = "";
  };

  return (
    <div className={styles.menuWrapper}>
      <div className={styles.menu}>
        <ul>
          <li onClick={handlePickImage}>
            <input
              ref={inputRef}
              type="file"
              accept="image/png,image/jpeg"
              hidden
              onChange={handleChange}
            />
            <FontAwesomeIcon icon={faImage} />
            <span>Send Image</span>
          </li>

          <li>
            <FontAwesomeIcon icon={faFilm} />
            <span>Send Video</span>
          </li>
        </ul>
      </div>
    </div>
  );
};
