import { Dispatch, SetStateAction } from "react";
import { createPortal } from "react-dom";
import styles from "./FiltersSelectModal.module.css";
import { SelectModal } from "@/components/ui/SelectModal/SelectModal";
import { FiltersState, useFiltersStore } from "@/store/filters/useFiltersStore";

interface Props {
  isTagModalShown: boolean;
  setIsTagModalShown: Dispatch<SetStateAction<boolean>>;
  setField: <K extends keyof FiltersState>(
    key: K,
    value: FiltersState[K],
  ) => void;
}

export const FiltersSelectModal = ({
  isTagModalShown,
  setIsTagModalShown,
  setField,
}: Props) => {
  return (
    <>
      {isTagModalShown &&
        createPortal(
          <div
            data-testid="tagModalOverlay"
            className={styles.tagModalOverlay}
            onClick={() => setIsTagModalShown(false)}
          >
            <SelectModal
              selectedTag={null}
              setIsModalShown={setIsTagModalShown}
              onSelect={(tag) => {
                const current = useFiltersStore.getState().tags;
                setField(
                  "tags",
                  current.find((t) => t.id === tag.id)
                    ? current
                    : [...current, tag],
                );

                setIsTagModalShown(false);
              }}
            />
          </div>,
          document.body,
        )}
    </>
  );
};
