import React from "react";
import styles from "./Row.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface Props {
  icon?: IconDefinition;
  label: string;
  value?: React.ReactNode;
  footerBtn?: boolean;
  deleteAcc?: boolean;
  onClick?: () => void;
  className?: string;
}

export const Row = ({
  icon,
  label,
  value,
  footerBtn,
  deleteAcc,
  onClick,
  className,
}: Props) => {
  return (
    <button
      onClick={onClick}
      className={`${styles.row} ${footerBtn ? styles.footerBtn : ""} ${
        deleteAcc ? styles.deleteAcc : ""
      } ${className || ""}`}
    >
      <div>
        <p>
          {icon && <FontAwesomeIcon icon={icon} />} {label}
        </p>
      </div>
      <p>{value}</p>
    </button>
  );
};
