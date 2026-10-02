import { Dispatch, SetStateAction } from "react";
import { BaseTag } from "@/types";
import styles from "./SelectModal.module.css";
import { useSelectTagLogic } from "./useSelectTagLogic";
import { Loader } from "@/components/ui/Loader/Loader";

interface Props {
  onSelect: (tag: BaseTag) => void;
  setIsModalShown: Dispatch<SetStateAction<boolean>>;
  selectedTag: BaseTag | null;
}

export const SelectModal = ({
  onSelect,
  setIsModalShown,
  selectedTag,
}: Props) => {
  const { inputValue, setInputValue, tags, isLoading } =
    useSelectTagLogic(selectedTag);

  const handleSelectTag = (tag: BaseTag) => {
    onSelect(tag);
    setIsModalShown(false);
  };

  return (
    <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
      <div className={styles.search}>
        <input
          onChange={(e) => setInputValue(e.target.value)}
          value={inputValue}
          type="text"
          placeholder="Search tag"
          className={styles.input}
        />
        <button
          onClick={() => setIsModalShown(false)}
          className={styles.closeBtn}
        >
          x
        </button>
      </div>

      <div className={styles.tags}>
        {isLoading && <Loader />}

        {tags.map((tag) => (
          <button
            key={tag.id}
            className={styles.tagButton}
            onClick={() => handleSelectTag(tag)}
          >
            {tag.name}
          </button>
        ))}
      </div>
    </div>
  );
};
