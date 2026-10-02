import styles from "../LocationStep.module.css";

interface Props {
  handleUseGeolocation: () => void;
}

export const GeoButton = ({ handleUseGeolocation }: Props) => {
  return (
    <button className={styles.geoButton} onClick={handleUseGeolocation}>
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4" />
        <path d="M12 18v4" />
        <path d="M2 12h4" />
        <path d="M18 12h4" />
      </svg>
      Use my current location
    </button>
  );
};
