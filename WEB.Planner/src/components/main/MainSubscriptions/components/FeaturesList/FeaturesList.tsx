import { FullFeatureType } from "@/constants/premiumOptions";
import styles from "./FeaturesList.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import clsx from "clsx";

interface Props {
  isVisible: boolean;
  filteredFeatures: FullFeatureType[];
}

const ICON_ACCENTS = [styles.accent1, styles.accent2, styles.accent3];

export const FeaturesList = ({ isVisible, filteredFeatures }: Props) => {
  if (!isVisible) return null;

  return (
    <div className={styles.content}>
      {filteredFeatures.map((feature, index) => (
        <div key={index} className={styles.row}>
          <span
            className={clsx(
              styles.iconChip,
              ICON_ACCENTS[index % ICON_ACCENTS.length],
            )}
          >
            <FontAwesomeIcon icon={feature.icon} />
          </span>
          <h4>{feature.text}</h4>
        </div>
      ))}
    </div>
  );
};
