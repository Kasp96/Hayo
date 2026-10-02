import styles from "../LocationStep.module.css";
import { Loader } from "../../../ui/Loader/Loader";

interface Props {
  handleInputChange: (value: string) => void;
  inputValue: string;
  isLoading: boolean;
}

export const LocationInput = ({ handleInputChange, inputValue, isLoading }: Props) => {
  return (
    <div className={styles.inputWrapper}>
      <svg
        className={styles.searchIcon}
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        onChange={(e) => handleInputChange(e.target.value)}
        id="location"
        name="location"
        type="text"
        placeholder="Search for your city..."
        value={inputValue}
        autoComplete="off"
      />
      {isLoading && (
        <div className={styles.inputLoader}>
          <Loader />
        </div>
      )}
    </div>
  );
};
