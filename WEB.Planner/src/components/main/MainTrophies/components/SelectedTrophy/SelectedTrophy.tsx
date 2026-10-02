import styles from "./SelectedTrophy.module.css";
import { Trophy, PutTrophyRequest } from "@/types";
import { TrophyHeader } from "../TrophyHeader/TrophyHeader";
import { TrophyCard } from "../TrophyCard/TrophyCard";

interface Props {
  sportId: string;
  deleteTrophy: (trophyId: string) => Promise<void>;
  editTrophy: (request: PutTrophyRequest) => Promise<void>;
  trophiesList: Trophy[];
  formatDatePL: (date: string) => string;
}

export const SelectedTrophy = ({
  sportId,
  deleteTrophy,
  trophiesList,
  editTrophy,
  formatDatePL,
}: Props) => {
  const sport = trophiesList.find((s) => s.baseTagId === sportId);

  if (!sport) return null;

  return (
    <div className={styles.section}>
      <TrophyHeader sport={sport} />
      <div className={styles.cards}>
        {sport.trophies.map((trophy) => (
          <TrophyCard
            formatDatePL={formatDatePL}
            editTrophy={editTrophy}
            key={trophy.id}
            trophy={trophy}
            sport={sport}
            deleteTrophy={deleteTrophy}
          />
        ))}
      </div>
    </div>
  );
};
