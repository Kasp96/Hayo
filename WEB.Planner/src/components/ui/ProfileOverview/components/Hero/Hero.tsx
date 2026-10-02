import { ProfileOverview } from "@/types";
import styles from "./Hero.module.css";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { convertHttpsToHttp } from "@/utils/convertHttpsToHttp";

interface Props {
  user: ProfileOverview;
}

export const Hero = ({ user }: Props) => {
  return (
    <div className={styles.hero}>
      <div className={styles.heroCover}>
        <img className={styles.heroCoverImg} src={convertHttpsToHttp(user.avatarUrl)} alt="" />
        <div className={styles.heroCoverFade} />
      </div>
      <div className={styles.heroBottom}>
        <div className={styles.avatarWrap}>
          <div className={styles.avatarGradient} />
          <img className={styles.avatar} src={convertHttpsToHttp(user.avatarUrl)} alt={user.name} />
        </div>
        <h2 className={styles.name}>
          {user?.name}
          <span className={styles.age}>, {user.age}</span>
        </h2>
        <p className={styles.heroCity}>
          <FontAwesomeIcon
            icon={faLocationDot}
            className={styles.heroCityIcon}
          />
          {user.city}
        </p>
      </div>
    </div>
  );
};
