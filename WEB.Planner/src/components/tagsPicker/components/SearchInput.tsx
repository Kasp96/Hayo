import { Dispatch, SetStateAction } from "react";
import styles from "../TagsPicker.module.css";

interface Props {
  inputValue: string;
  setInputValue: Dispatch<SetStateAction<string>>;
}

export const SearchInput = ({ inputValue, setInputValue }: Props) => {
  return (
    <div className={styles.searchBar}>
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
        onChange={(e) => setInputValue(e.target.value)}
        type="text"
        placeholder="Search activities…"
        value={inputValue}
      />
    </div>
  );
};
