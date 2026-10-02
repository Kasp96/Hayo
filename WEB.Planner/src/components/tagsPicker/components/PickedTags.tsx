import styles from "../TagsPicker.module.css";
import { SelectedTagInList } from "../useTagsLogic";

interface Props {
  selectedTags: SelectedTagInList[];
  handleEditTag: (id: string) => void;
  handleDeleteTag: (id: string) => void;
}

export const PickedTags = ({
  selectedTags,
  handleEditTag,
  handleDeleteTag,
}: Props) => {
  return (
    <div className={styles.pickedList}>
      {selectedTags.length === 0 && (
        <p className={styles.emptyHint}>No activities selected yet</p>
      )}
      {selectedTags.map((tag) => (
        <div key={tag.id} className={styles.pickedItem}>
          <div className={styles.pickedInfo}>
            <span className={styles.pickedName}>{tag.name}</span>
            {tag.levelLabel && (
              <span className={styles.pickedLevel}>{tag.levelLabel}</span>
            )}
          </div>
          <div className={styles.pickedActions}>
            {tag.levelLabel && (
              <button
                className={styles.actionBtn}
                onClick={() => handleEditTag(tag.id)}
                aria-label="Edit level"
              >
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
              </button>
            )}
            <button
              className={`${styles.actionBtn} ${styles.deleteBtn}`}
              onClick={() => handleDeleteTag(tag?.id)}
              aria-label="Delete tag"
            >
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
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
