import styles from "../PicturesStep.module.css";
import { convertHttpsToHttp } from "@/utils/convertHttpsToHttp";

interface Props {
  mainPhoto: string | null;
  handleFileChange: (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => void;
}

export const PicturesSlot = ({ mainPhoto, handleFileChange }: Props) => {
  return (
    <label className={`${styles.slot} ${styles.mainSlot}`}>
      {mainPhoto ? (
        <img src={convertHttpsToHttp(mainPhoto) || mainPhoto} alt="Main profile" className={styles.preview} />
      ) : (
        <div className={styles.placeholder}>
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
          <span>Tap to upload</span>
        </div>
      )}
      {mainPhoto && (
        <div className={styles.editBadge}>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
          </svg>
        </div>
      )}
      <input
        type="file"
        accept="image/png,image/jpeg"
        className={styles.hiddenInput}
        onChange={(e) => handleFileChange(e, 0)}
      />
      <span className={styles.mainLabel}>Main photo</span>
    </label>
  );
};
