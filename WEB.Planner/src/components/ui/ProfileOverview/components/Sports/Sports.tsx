import styles from "../../ProfileOverview.module.css";
import sportStyles from "./Sports.module.css";
import { ProfileOverview } from "@/types";

const LEVEL_META: Record<number, { label: string; cls: string }> = {
  0: { label: "Beginner", cls: sportStyles.lvl1 },
  1: { label: "Intermediate", cls: sportStyles.lvl2 },
  2: { label: "Advanced", cls: sportStyles.lvl3 },
};

interface Props {
  user: ProfileOverview;
}

export const Sports = ({ user }: Props) => {
  const sports = user.tags;

  return (
    <>
      <section className={styles.card}>
        <p className={styles.sectionLabel}>Sports</p>
        <div className={sportStyles.sportsList}>
          {!sports
            ? ""
            : sports.map((sport) => {
                const meta = LEVEL_META[sport.level];
                if (!meta) return null;
                return (
                  <div
                    key={sport.name}
                    className={`${sportStyles.sportItem} ${meta.cls}`}
                  >
                    <span className={sportStyles.sportName}>{sport.name}</span>
                    <div className={sportStyles.sportBar}>
                      {[0, 1, 2].map((s) => (
                        <span
                          key={s}
                          className={`${sportStyles.sportSeg} ${s <= sport.level ? sportStyles.sportSegOn : ""}`}
                        />
                      ))}
                    </div>
                    <span className={sportStyles.sportLevelText}>
                      {meta.label}
                    </span>
                  </div>
                );
              })}
        </div>
      </section>
    </>
  );
};
