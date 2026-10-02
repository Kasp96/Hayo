import styles from "../LocationStep.module.css";
import { City } from "@/types";

interface Props {
  isLoading: boolean;
  citiesList: City[];
  handleCitySelect: (city: City) => void;
}

export const DropdownMenu = ({
  isLoading,
  citiesList,
  handleCitySelect,
}: Props) => {
  return (
    <>
      {!isLoading && citiesList.length > 0 && (
        <ul className={styles.dropdown}>
          {citiesList.map((city: City) => (
            <li
              key={city.id}
              className={styles.dropdownItem}
              onClick={() => handleCitySelect(city)}
              tabIndex={0}
            >
              <svg
                className={styles.pinIcon}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{city.fullName}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
};
