import { Dispatch, SetStateAction } from "react";
import { AttributeType } from "@/constants/profileAttributes";
import styles from "./ProfileAttributes.module.css";
import { Row } from "@/components/ui/Row/Row";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";

interface Props {
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
  attributes: AttributeType[];
  setActiveAttributeIndex: Dispatch<SetStateAction<number | null>>;
}

export const ProfileAttributes = ({
  setIsModalOpen,
  attributes,
  setActiveAttributeIndex,
}: Props) => {
  return (
    <div className={styles.attributesSection}>
      <h3>About me</h3>
      <p>A few details that help others get to know you.</p>

      <div className={styles.attributesBox}>
        {attributes.slice(0, 5).map((el) => (
          <Row
            onClick={() => {
              setIsModalOpen(true);
              setActiveAttributeIndex(el.id);
            }}
            className={styles.profileRow}
            key={el.id}
            icon={el.icon}
            label={el.label}
            value={
              <>
                <span>{el.value === 0 ? "-" : el.value}</span>
                <FontAwesomeIcon
                  icon={faAngleRight}
                  className={styles.arrowIcon}
                />
              </>
            }
          />
        ))}
      </div>
    </div>
  );
};
