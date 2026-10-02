import styles from "./ActivitySelectModal.module.css";
import { faXmark, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Loader } from "@/components/ui/Loader/Loader";

export interface ActivityItem {
  id: string;
  name: string;
}

interface Props {
  title: string;
  items: ActivityItem[];
  selectedId: string | null;
  searchValue: string;
  onSearchChange: (value: string) => void;
  resultsLabel: string;
  isLoading?: boolean;
  onSelect: (item: ActivityItem) => void;
  onClose: () => void;
}

export const ActivitySelectModal = ({
  title,
  items,
  selectedId,
  searchValue,
  onSearchChange,
  resultsLabel,
  isLoading,
  onSelect,
  onClose,
}: Props) => {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          <button className={styles.closeButton} onClick={onClose}>
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <div className={styles.searchBar}>
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className={styles.searchIcon}
          />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search activities…"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className={styles.sectionLabel}>
          <span className={styles.sectionDot} />
          <span>{resultsLabel}</span>
        </div>

        <div className={styles.tagsCloud}>
          {isLoading && <Loader smallLoader />}

          {!isLoading &&
            items.map((item) => (
              <button
                key={item.id}
                className={`${styles.tag} ${item.id === selectedId ? styles.tagActive : ""}`}
                onClick={() => onSelect(item)}
              >
                {item.name}
              </button>
            ))}

          {!isLoading && items.length === 0 && (
            <span className={styles.emptyHint}>No matches found</span>
          )}
        </div>
      </div>
    </div>
  );
};
