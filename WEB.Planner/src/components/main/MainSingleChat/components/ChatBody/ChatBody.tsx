import React, { Fragment, useState } from "react";
import { Items } from "@/types";
import styles from "./ChatBody.module.css";
import { useAuthStore } from "@/store/auth/useAuthStore";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCheckDouble } from "@fortawesome/free-solid-svg-icons";
import { Loader } from "@/components/ui/Loader/Loader";
import { AudioPlayer } from "@/components/ui/AudioPlayer/AudioPlayer";
import { ImageLightbox } from "@/components/ui/ImageLightbox/ImageLightbox";
import { calculateLastMessageTime } from "@/utils/calculateLastMessageTime";
import { convertHttpsToHttp } from "@/utils/convertHttpsToHttp";

interface Props {
  handleScroll: (e: React.UIEvent<HTMLDivElement>) => void;
  chatRef: React.RefObject<HTMLDivElement | null>;
  isLoading: boolean;
  messages: Items[];
  isTyping: boolean;
}

export const ChatBody = ({
  handleScroll,
  chatRef,
  isLoading,
  messages,
  isTyping,
}: Props) => {
  const myUserId = useAuthStore((state) => state.myUserId);
  const [currentPlayingAudioId, setCurrentPlayingAudioId] = useState<
    string | null
  >(null);
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [clickedMsgId, setClickedMsgId] = useState<string | null>("");
  const lastMessage = messages.at(-1);
  const isLastMessageMine = lastMessage?.senderId === myUserId;

  return (
    <div onScroll={handleScroll} ref={chatRef} className={styles.chatBody}>
      {isLoading && <Loader smallLoader />}

      {messages.map((msg) => {
        const isMine = msg.senderId === myUserId;
        const isReadByOther = msg.readBy?.some((r) => r.userId !== myUserId);

        return (
          <Fragment key={msg.clientMessageId}>
            <div
              onClick={() => {
                clickedMsgId === msg.id && msg.type === 0
                  ? setClickedMsgId(null)
                  : setClickedMsgId(msg.id);
              }}
              className={`${styles.message} 
            ${isMine ? styles.right : styles.left} 
            ${msg.type === 1 ? styles.imageMessage : ""}`}
            >
              {msg.type === 0 && <div>{msg.content}</div>}
              {msg.type === 1 && (
                <img
                  src={convertHttpsToHttp(msg.attachment?.preSignedUrl)}
                  className={styles.imageContent}
                  onClick={(e) =>
                    setActiveImage((e.target as HTMLImageElement).currentSrc)
                  }
                />
              )}

              {msg.type === 2 && (
                <AudioPlayer
                  msg={msg}
                  isActive={currentPlayingAudioId === msg.clientMessageId}
                  onPlay={() => setCurrentPlayingAudioId(msg.clientMessageId)}
                  onStop={() => setCurrentPlayingAudioId(null)}
                />
              )}

              {isMine && msg.id === lastMessage?.id && isLastMessageMine && (
                <FontAwesomeIcon
                  className={styles.readMark}
                  icon={isReadByOther ? faCheckDouble : faCheck}
                />
              )}
            </div>
            {clickedMsgId === msg.id && msg.type === 0 ? (
              <span
                className={`${styles.messageSentTime} ${isMine ? styles.rightMsgTime : styles.leftMsgTime}`}
              >
                {`sent ${calculateLastMessageTime(msg.sentAt)}`}
              </span>
            ) : (
              ""
            )}
          </Fragment>
        );
      })}

      {isTyping && (
        <div
          className={`${styles.message} ${styles.left} ${styles.typingIndicator}`}
        >
          <span />
          <span />
          <span />
        </div>
      )}

      <ImageLightbox src={activeImage} onClose={() => setActiveImage(null)} />
    </div>
  );
};
