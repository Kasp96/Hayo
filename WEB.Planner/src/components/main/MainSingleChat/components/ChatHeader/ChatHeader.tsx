import { Dispatch, SetStateAction } from "react";
import styles from "./ChatHeader.module.css";
import { ActiveChat } from "@/components/main/MainChats/MainChats";
import ARROW_IMG from "@/assets/arrow-black.svg";
import DOTS_IMG from "@/assets/dots.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faVideo } from "@fortawesome/free-solid-svg-icons";
import { VIEWS } from "@/constants/mainSections";
import { convertHttpsToHttp } from "@/utils/convertHttpsToHttp";

interface Props {
  setActiveChat: Dispatch<SetStateAction<ActiveChat | null>>;
  setView: (view: keyof typeof VIEWS) => void;
  presignedAvatarUrl: string;
  VIEWS: typeof VIEWS;
  name: string;
  truncate: (text: string, maxLength: number) => string;
  userId: string | undefined;
  openProfile: (userId: string | undefined) => void;
}

export const ChatHeader = ({
  setActiveChat,
  setView,
  presignedAvatarUrl,
  VIEWS,
  name,
  userId,
  openProfile,
}: Props) => {
  return (
    <div className={styles.chatHeader}>
      <img
        onClick={() => {
          setActiveChat(null);
          setView(VIEWS.MAIN);
        }}
        className={styles.arrow}
        src={ARROW_IMG}
      />
      <div className={styles.user}>
        <div>
          <img
            onClick={() => openProfile(userId)}
            className={styles.userImg}
            src={convertHttpsToHttp(presignedAvatarUrl)}
            alt="user image"
          />
        </div>
        <div className={styles.userNameWrapper}>
          <h2>{name}</h2>
          <p>Online</p>
        </div>
      </div>
      <div className={styles.headerIcons}>
        <FontAwesomeIcon icon={faPhone} />
        <FontAwesomeIcon icon={faVideo} />
        <img src={DOTS_IMG} />
      </div>
    </div>
  );
};
