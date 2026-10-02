import { ReactNode } from "react";
import styles from "./Button.module.css";
import { Link } from "react-router-dom";
import clsx from "clsx";

interface Props {
  children: ReactNode;
  to?: string;
  className?: string;
  onClick?: () => void;
  hasExtraMargin?: boolean;
  hasExtraPadding?: boolean;
  fullWidth?: boolean;
  purple?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export const Button = ({
  children,
  to,
  className,
  onClick,
  hasExtraMargin,
  type,
  hasExtraPadding,
  fullWidth,
  purple,
  disabled,
}: Props) => {
  const buttonClass = clsx(
    styles.button,
    className,
    hasExtraPadding && styles.extraPadding,
    hasExtraMargin && styles.margin,
    fullWidth && styles.fullWidth,
    purple && styles.purple,
    disabled && styles.disabled,
  );

  if (to) {
    return (
      <Link to={to} className={buttonClass}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={buttonClass}>
      {children}
    </button>
  );
};
