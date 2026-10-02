import styles from "../TagsPicker.module.css";
import { Loader } from "@/components/ui/Loader/Loader";
import { BaseTag } from "@/types";
import { SelectedTagInList } from "../useTagsLogic";

interface Props {
  inputValue: string;
  suggestedTags: string[];
  handleSelectTag: (tag: string | BaseTag) => void;
  filteredTags: BaseTag[];
  isPending: boolean;
  isShowMoreBtnShown: boolean;
  handleShowMoreTags: () => void;
  selectedTags: SelectedTagInList[];
}

export const TagSearchPanel = ({
  inputValue,
  suggestedTags,
  selectedTags,
  handleSelectTag,
  filteredTags,
  isPending,
  isShowMoreBtnShown,
  handleShowMoreTags,
}: Props) => {
  const currentlySelectedTags = selectedTags.map((tag) => tag.name);

  return (
    <div className={styles.tagsCloud}>
      {inputValue === ""
        ? [...suggestedTags]
            .filter((tag) => !currentlySelectedTags.includes(tag))
            .sort((a, b) => a.length - b.length)
            .map((tag) => (
              <button key={tag} className={styles.tag} onClick={() => handleSelectTag(tag)}>
                {tag}
              </button>
            ))
        : filteredTags
            .sort((a, b) => a.name.length - b.name.length)
            .map((tag) => (
              <button
                className={styles.tag}
                onClick={() => handleSelectTag(tag)}
                key={tag.id}
              >
                {tag.name}
              </button>
            ))}
      {isPending && <Loader smallLoader />}
      {isShowMoreBtnShown && (
        <button onClick={handleShowMoreTags} className={styles.showMore}>
          Show more
        </button>
      )}
    </div>
  );
};
