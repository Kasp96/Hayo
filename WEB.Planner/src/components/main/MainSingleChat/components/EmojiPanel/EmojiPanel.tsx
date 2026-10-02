import styles from "./EmojiPanel.module.css";
import { EMOJIS } from "@/constants/emojis";

interface Props {
  emojiRef: React.RefObject<HTMLDivElement | null>;
  showEmojis: boolean;
  onEmojiClick: (emoji: string) => void;
}

export const EmojiPanel = ({ emojiRef, showEmojis, onEmojiClick }: Props) => {
  return (
    <div
      ref={emojiRef}
      className={`${styles.emojiPanel} ${showEmojis ? styles.show : ""} `}
    >
      {EMOJIS.map((emoji, index) => {
        return (
          <button key={index} onClick={() => onEmojiClick(emoji)}>
            {emoji}
          </button>
        );
      })}
    </div>
  );
};
