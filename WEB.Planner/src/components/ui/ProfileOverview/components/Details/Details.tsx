import styles from "../../ProfileOverview.module.css";
import detailsStyles from "./Details.module.css";
import {
  faDumbbell,
  faHand,
  faLocationDot,
  faRulerVertical,
  faVenusMars,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ProfileOverview } from "@/types";
import { GENDER_LABELS } from "@/constants/genders";
import {
  FREQUENCY_LABELS,
  HANDEDNESS_LABELS,
} from "@/constants/profileAttributes";

interface Props {
  user: ProfileOverview;
}

export const Details = ({ user }: Props) => {
  const details = [
    { id: 0, icon: faLocationDot, value: user.city },
    {
      id: 1,
      icon: faRulerVertical,
      value: user.height ? user.height + " " + "cm" : "-",
    },
    {
      id: 2,
      icon: faVenusMars,
      value: user.gender !== null ? GENDER_LABELS[Number(user.gender)] : "-",
    },
    {
      id: 3,
      icon: faHand,
      value:
        user.handedness !== null
          ? HANDEDNESS_LABELS[Number(user.handedness)]
          : "-",
    },
    {
      id: 4,
      icon: faDumbbell,
      value:
        user.trainingFrequency !== null
          ? FREQUENCY_LABELS[Number(user.trainingFrequency)]
          : "-",
    },
  ];
  return (
    <section className={styles.card}>
      <p className={styles.sectionLabel}>Details</p>
      <div className={detailsStyles.detailsGrid}>
        {details.map((detail) => {
          return (
            <div key={detail.id} className={detailsStyles.detailItem}>
              <FontAwesomeIcon
                icon={detail.icon}
                className={detailsStyles.detailIcon}
              />
              <span className={detailsStyles.detailVal}>{detail.value}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
