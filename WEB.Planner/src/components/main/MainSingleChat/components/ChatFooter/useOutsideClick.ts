import React, { useEffect } from "react";

interface Props {
  isMenuOpen: boolean;
  ref: React.RefObject<HTMLDivElement | null>;
  onOutsideClick: () => void;
}

export const useOutsideClick = ({ isMenuOpen, ref, onOutsideClick }: Props) => {
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleClick = (e: MouseEvent) => {
      if (ref?.current && ref.current.contains(e.target as Node)) return;

      onOutsideClick();
    };

    document.addEventListener("mousedown", handleClick);

    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, [isMenuOpen, ref, onOutsideClick]);
};
