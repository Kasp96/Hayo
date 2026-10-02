import styles from "./TimeSelect.module.css";
import { useTimeSelectLogic } from "./useTimeSelectLogic";

interface Props {
  value: string;
  onChange: (val: string) => void;
  invalid?: boolean;
}

export const TimeSelect = ({ value, onChange, invalid }: Props) => {
  const {
    open,
    dropDirection,
    containerRef,
    setOpen,
    listRef,
    handleSelect,
    options,
  } = useTimeSelectLogic({ value, onChange });

  return (
    <div className={styles.wrapper} ref={containerRef}>
      <button
        type="button"
        className={`${styles.trigger} ${
          open ? styles.triggerOpen : ""
        } ${invalid ? styles.triggerInvalid : ""}`}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={styles.triggerValue}>{value}</span>
        <svg
          className={`${styles.chevron} ${open ? styles.chevronUp : ""}`}
          width="10"
          height="10"
          viewBox="0 0 12 12"
          fill="none"
        >
          <path
            d="M2 4.5L6 8.5L10 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div
          className={`${styles.dropdown} ${dropDirection === "up" ? styles.dropdownUp : ""}`}
        >
          <ul className={styles.list} ref={listRef}>
            {options.map((time) => (
              <li
                key={time}
                className={`${styles.item} ${time === value ? styles.itemActive : ""}`}
                onMouseDown={() => handleSelect(time)}
              >
                {time}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
