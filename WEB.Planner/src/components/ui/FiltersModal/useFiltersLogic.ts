import { useFiltersStore } from "@/store/filters/useFiltersStore";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";

interface Props {
  setAreUserFiltersShown: Dispatch<SetStateAction<boolean>>;
}

export const useFiltersLogic = ({ setAreUserFiltersShown }: Props) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [isTagModalShown, setIsTagModalShown] = useState(false);
  const setField = useFiltersStore((s) => s.setField);

  function checkOutsideClick(e: MouseEvent) {
    if (!modalRef.current?.contains(e.target as Node)) {
      setAreUserFiltersShown(false);
    }
  }

  useEffect(() => {
    document.addEventListener("click", checkOutsideClick);
    return () => document.removeEventListener("click", checkOutsideClick);
  }, [setAreUserFiltersShown]);

  const toggleGender = (value: number) => {
    const current = useFiltersStore.getState().genders;
    setField(
      "genders",
      current.includes(value)
        ? current.filter((g) => g !== value)
        : [...current, value],
    );
  };

  const removeTag = (id: string) => {
    const current = useFiltersStore.getState().tags;
    setField(
      "tags",
      current.filter((t) => t.id !== id),
    );
  };

  return {
    isTagModalShown,
    setIsTagModalShown,
    modalRef,
    toggleGender,
    removeTag,
    setField,
  };
};
