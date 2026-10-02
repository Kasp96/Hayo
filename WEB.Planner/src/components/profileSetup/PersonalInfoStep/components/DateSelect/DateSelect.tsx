import styles from "./DateSelect.module.css";
import { useDateSelectLogic } from "./useDateSelectLogic";

interface Props {
  value: string;
  onChange: (val: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
}

export const DateSelect = ({
  value,
  onChange,
  options,
  placeholder,
}: Props) => {
  const { open, containerRef, setOpen, selected, listRef, handleSelect } =
    useDateSelectLogic({ options, value, onChange });

  return (
    <div className={styles.wrapper} ref={containerRef}>
      <button
        type="button"
        className={`${styles.trigger} ${open ? styles.triggerOpen : ""}`}
        onClick={() => setOpen((v) => !v)}
      >
        <span
          className={selected ? styles.triggerValue : styles.triggerPlaceholder}
        >
          {selected ? selected.label : placeholder}
        </span>
        <svg
          className={`${styles.chevron} ${open ? styles.chevronUp : ""}`}
          width="12"
          height="12"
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
        <div className={styles.dropdown}>
          <ul className={styles.list} ref={listRef}>
            {options.map((opt) => (
              <li
                key={opt.value}
                className={`${styles.item} ${opt.value === value ? styles.itemActive : ""}`}
                onMouseDown={() => handleSelect(opt.value)}
              >
                {opt.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
