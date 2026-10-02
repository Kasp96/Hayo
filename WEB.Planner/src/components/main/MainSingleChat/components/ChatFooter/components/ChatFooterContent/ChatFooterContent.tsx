import React, { Dispatch, SetStateAction } from "react";
import styles from "./ChatFooterContent.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faIcons } from "@fortawesome/free-solid-svg-icons";
import { faFaceSmile } from "@fortawesome/free-regular-svg-icons";
import { AttachmentMenu } from "@/components/ui/AttachmentMenu/AttachmentMenu";
import { VoiceAndImageMessage } from "@/types";

interface Props {
  handleOpenEmojis: () => void;
  textRef: React.RefObject<HTMLTextAreaElement | null>;
  wrapperRef: React.RefObject<HTMLDivElement | null>;
  isMenuShown: boolean;
  setIsMenuShown: Dispatch<SetStateAction<boolean>>;
  buildImageMessage: (file: File) => Promise<VoiceAndImageMessage | null>;
  conversationId: string;
  handleSend: (content: string) => void;
  handleInput: () => void;
  sendConversationMessages: (
    conversationId: string,
    clientMessageId: string,
    content: string | FormData,
  ) => Promise<void>;
  inputValue: string;
  setInputValue: Dispatch<SetStateAction<string>>;
  resetTextareaHeight: () => void;
  notifyTyping: () => void;
  stopTyping: () => void;
  handlePaste: (e: React.ClipboardEvent, handleImageSelected: (file: File) => Promise<void>) => Promise<void>;
}

export const ChatFooterContent = ({
  handleOpenEmojis,
  textRef,
  wrapperRef,
  isMenuShown,
  setIsMenuShown,
  buildImageMessage,
  conversationId,
  handleSend,
  handleInput,
  sendConversationMessages,
  inputValue,
  setInputValue,
  resetTextareaHeight,
  notifyTyping,
  stopTyping,
  handlePaste,
}: Props) => {
  const handleImageSelected = async (file: File) => {
    const result = await buildImageMessage(file);
    if (!result) return;

    await sendConversationMessages(
      conversationId,
      result.clientMessageId,
      result.formData,
    );
  };

  return (
    <div className={styles.chatFooterContent}>
      <span
        onClick={handleOpenEmojis}
        className={`${styles.emoji} ${styles.icons}`}
      >
        <FontAwesomeIcon icon={faFaceSmile} />
      </span>

      <div className={styles.iconsWrapper} ref={wrapperRef}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsMenuShown((prev) => !prev);
          }}
          className={`${styles.photos} ${styles.icons}`}
        >
          <FontAwesomeIcon icon={faIcons} />
        </button>
        {isMenuShown && (
          <AttachmentMenu
            onImageSelected={handleImageSelected}
            onClose={() => setIsMenuShown(false)}
          />
        )}
      </div>

      <textarea
        ref={textRef}
        onPaste={async (e) => {
          await handlePaste(e, handleImageSelected);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            if (inputValue.trim()) {
              stopTyping();
              handleSend(inputValue);
              setInputValue("");
              resetTextareaHeight();
            }
          }
        }}
        onChange={(e) => {
          setInputValue(e.target.value);
          notifyTyping();
        }}
        onInput={handleInput}
        placeholder="Message"
        value={inputValue}
      />
    </div>
  );
};
