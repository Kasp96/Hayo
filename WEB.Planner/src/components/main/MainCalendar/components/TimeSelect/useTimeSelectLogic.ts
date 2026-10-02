import { useState, useRef, useEffect, useLayoutEffect } from "react";

interface Props {
  value: string;
  onChange: (val: string) => void;
}

const TIME_OPTIONS = Array.from({ length: 24 * 4 }, (_, i) => {
  const hours = String(Math.floor(i / 4)).padStart(2, "0");
  const minutes = String((i % 4) * 15).padStart(2, "0");
  return `${hours}:${minutes}`;
});

const DROPDOWN_HEIGHT = 4 * 36 + 16;

export const useTimeSelectLogic = ({ value, onChange }: Props) => {
  const [open, setOpen] = useState(false);
  const [dropDirection, setDropDirection] = useState<"down" | "up">("down");
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useLayoutEffect(() => {
    if (open && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setDropDirection(spaceBelow < DROPDOWN_HEIGHT ? "up" : "down");
    }
  }, [open]);

  useEffect(() => {
    if (open && listRef.current) {
      const idx = TIME_OPTIONS.indexOf(value);
      const itemHeight = 36;
      listRef.current.scrollTop = Math.max(0, idx * itemHeight - itemHeight);
    }
  }, [open]);

  const handleSelect = (time: string) => {
    onChange(time);
    setOpen(false);
  };

  return {
    open,
    dropDirection,
    containerRef,
    setOpen,
    listRef,
    handleSelect,
    options: TIME_OPTIONS,
  };
};
