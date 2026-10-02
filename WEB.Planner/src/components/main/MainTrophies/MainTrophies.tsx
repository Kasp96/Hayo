import styles from "./MainTrophies.module.css";
import { Trophy } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCirclePlus } from "@fortawesome/free-solid-svg-icons";
import { Button } from "../../ui/Button/Button";
import DEFAULT_IMG from "@/assets/placeholderTrophy.png";
import { TrophiesLayout } from "@/layouts/TropiesLayout/TrophiesLayout";
import { AddNewTrophy } from "./components/AddNewTrophy/AddNewTrophy";
import { SelectedTrophy } from "./components/SelectedTrophy/SelectedTrophy";
import { VIEWS } from "@/constants/mainSections";
import { useTrophiesLogic } from "./useTrophiesLogis";
import { Loader } from "../../ui/Loader/Loader";
import { convertHttpsToHttp } from "@/utils/convertHttpsToHttp";

interface Props {
  selectedSport: Trophy | null;
  view: keyof typeof VIEWS;
  setSelectedSport: (sport: Trophy | null) => void;
  setView: (view: keyof typeof VIEWS) => void;
}

export const MainTrophies = ({
  selectedSport,
  setSelectedSport,
  view,
  setView,
}: Props) => {
  const {
    trophiesList,
    sendTrophy,
    deleteTrophy,
    editTrophy,
    formatDatePL,
    isPending,
    isModalShown,
    setIsModalShown,
    selectedTag,
    setSelectedTag,
  } = useTrophiesLogic({ selectedSport, setSelectedSport, setView });

  return (
    <>
      {isPending ? (
        <Loader />
      ) : (
        <TrophiesLayout>
          {view === VIEWS.ADD_TROPHY ? (
            <AddNewTrophy
              selectedTag={selectedTag}
              setSelectedTag={setSelectedTag}
              isModalShown={isModalShown}
              setIsModalShown={setIsModalShown}
              formatDatePL={formatDatePL}
              setView={setView}
              sendTrophy={sendTrophy}
            />
          ) : selectedSport ? (
            <SelectedTrophy
              formatDatePL={formatDatePL}
              editTrophy={editTrophy}
              trophiesList={trophiesList}
              sportId={selectedSport?.baseTagId}
              deleteTrophy={deleteTrophy}
            />
          ) : (
            <div className={styles.section}>
              {trophiesList.length === 0 ? (
                <h2 className={styles.noTrophyInfo}>
                  Add your first trophy! 🏆
                </h2>
              ) : (
                <div className={styles.cards}>
                  {trophiesList.map((tag, index) => (
                    <button
                      className={styles.card}
                      key={index}
                      onClick={() => setSelectedSport(tag)}
                    >
                      <img
                        className={styles.bgImage}
                        src={convertHttpsToHttp(tag.trophies[0]?.photos[0]?.url) || DEFAULT_IMG}
                        alt={`${tag.baseTagName} background`}
                      />
                      <p className={styles.label}>{tag.baseTagName}</p>
                      <span className={styles.amount}>
                        {tag.trophies.length}
                      </span>
                    </button>
                  ))}
                </div>
              )}
              <Button
                onClick={() => setView(VIEWS.ADD_TROPHY)}
                className={styles.addButton}
                purple
              >
                <FontAwesomeIcon
                  className={styles.addIcon}
                  icon={faCirclePlus}
                />
                Add a new Trophy
              </Button>
            </div>
          )}
        </TrophiesLayout>
      )}
    </>
  );
};
