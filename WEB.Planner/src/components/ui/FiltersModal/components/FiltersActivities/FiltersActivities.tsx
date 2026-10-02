import { Dispatch, SetStateAction } from "react";
import styles from "./FiltersActivities.module.css";
import sharedStyles from "../../FiltersModal.module.css";
import { useFiltersStore } from "@/store/filters/useFiltersStore";

interface Props {
  removeTag: (id: string) => void;
  setIsTagModalShown: Dispatch<SetStateAction<boolean>>;
}

export const FiltersActivities = ({ removeTag, setIsTagModalShown }: Props) => {
  const tags = useFiltersStore((s) => s.tags);

  return (
    <div className={sharedStyles.section}>
      <span className={sharedStyles.sectionLabel}>Activity tags</span>
      <div className={styles.tagsRow}>
        {tags.map((tag) => (
          <span key={tag.id} className={styles.tag}>
            {tag.name}
            <button
              className={styles.tagRemove}
              onClick={() => removeTag(tag.id)}
            >
              ✕
            </button>
          </span>
        ))}
        <button
          className={styles.addTagBtn}
          onClick={() => setIsTagModalShown(true)}
        >
          + Add tag
        </button>
      </div>
    </div>
  );
};
