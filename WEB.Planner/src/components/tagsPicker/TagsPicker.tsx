import React from "react";
import styles from "./TagsPicker.module.css";
import { useTagsLogic } from "./useTagsLogic";
import { LevelsModal } from "../ui/LevelsModal/LevelsModal";
import { SearchInput } from "./components/SearchInput";
import { TagSearchPanel } from "./components/TagSearchPanel";
import { PickedTags } from "./components/PickedTags";

interface Props {
  children?: React.ReactNode;
}

export const TagsPicker = ({ children }: Props) => {
  const {
    inputValue,
    setInputValue,
    suggestedTags,
    filteredTags,
    isPending,
    handleShowMoreTags,
    handleSelectTag,
    isModalShown,
    setIsModalShown,
    selectedTag,
    selectedTags,
    handleSelectLevel,
    handleDeleteTag,
    handleEditTag,
    isShowMoreBtnShown,
  } = useTagsLogic();

  return (
    <div>
      {isModalShown && (
        <>
          <div className={styles.bgShadow} />
          <LevelsModal
            handleSelectLevel={handleSelectLevel}
            selectedTag={selectedTag}
            setIsModalShown={setIsModalShown}
          />
        </>
      )}
      <div
        className={`${styles.wrapper} ${isModalShown ? styles.blurred : ""}`}
      >
        {children}
        <SearchInput inputValue={inputValue} setInputValue={setInputValue} />

        <div className={styles.sectionLabel}>
          <span className={styles.sectionDot} />
          <span>{inputValue.length > 1 ? "Search Results" : "Suggested"}</span>
        </div>

        <TagSearchPanel
          inputValue={inputValue}
          suggestedTags={suggestedTags}
          selectedTags={selectedTags}
          handleSelectTag={handleSelectTag}
          filteredTags={filteredTags}
          isPending={isPending}
          isShowMoreBtnShown={isShowMoreBtnShown}
          handleShowMoreTags={handleShowMoreTags}
        />

        <div className={styles.pickedHeader}>
          <span className={styles.pickedLine} />
          <span className={styles.pickedLabel}>Picked activities</span>
          <span className={styles.pickedLine} />
        </div>

        <PickedTags
          selectedTags={selectedTags}
          handleEditTag={handleEditTag}
          handleDeleteTag={handleDeleteTag}
        />
      </div>
    </div>
  );
};
