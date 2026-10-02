import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "./Trophies.module.css";
import { faCalendarDays } from "@fortawesome/free-solid-svg-icons";
import { ProfileOverview } from "@/types";
import DEFAULT_IMG from "@/assets/placeholderTrophy.png";
import { convertHttpsToHttp } from "@/utils/convertHttpsToHttp";

interface Props {
  user: ProfileOverview;
}

export const Trophies = ({ user }: Props) => {
  return (
    <>
      <section className={styles.cardNoPad}>
        <p className={styles.sectionLabelPadded}>Trophies</p>
        <div className={styles.trophyList}>
          {user.trophies?.map((t) => (
            <div key={t.id} className={styles.trophyCard}>
              <div className={styles.trophyBanner}>
                <img
                  src={convertHttpsToHttp(t.photoUrl) ?? DEFAULT_IMG}
                  alt={t.title}
                  className={styles.trophyPhoto}
                />
                <div className={styles.trophyOverlay} />
                <span className={styles.trophySportTag}>{t.sport}</span>
                <div className={styles.trophyPhotoFooter}>
                  <span className={styles.trophyEmojiFloat}>{t.emoji}</span>
                  <p className={styles.trophyPhotoTitle}>{t.title}</p>
                </div>
              </div>
              <div className={styles.trophyBody}>
                <p className={styles.trophyMeta}>
                  <FontAwesomeIcon
                    icon={faCalendarDays}
                    className={styles.trophyMetaIcon}
                  />
                  {t.date}
                </p>
                <p className={styles.trophyDesc}>{t.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
