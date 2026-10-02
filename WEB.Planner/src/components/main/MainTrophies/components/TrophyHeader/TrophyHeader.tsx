import { Trophy } from "@/types";
import styles from "./TrophyHeader.module.css";
import DEFAULT_IMG from "@/assets/logoTiny.png";
import { convertHttpsToHttp } from "@/utils/convertHttpsToHttp";

interface Props {
  sport: Trophy;
}

export const TrophyHeader = ({ sport }: Props) => {
  const count = sport.trophies.length;
  const label = count === 1 ? "Trophy" : "Trophies";

  return (
    <div className={styles.header}>
      <img
        src={convertHttpsToHttp(sport.trophies[0]?.photos[0]?.url) || DEFAULT_IMG}
        alt="selected trophy background image"
      />
      <div className={styles.content}>
        <h2>{sport.baseTagName}</h2>
        <p className={styles.amount}>
          <span>{sport.trophies.length}</span> {label}
        </p>
      </div>
    </div>
  );
};
