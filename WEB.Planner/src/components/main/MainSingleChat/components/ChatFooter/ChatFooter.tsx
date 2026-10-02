import React, { useState, useRef, Dispatch, SetStateAction } from "react";
import { Fragment } from "react";
import styles from "./ChatFooter.module.css";
import { useOutsideClick } from "./useOutsideClick";
import { useChatFooterLogic } from "./useChatFooterLogic";
import { useSendFilesLogic } from "../../useSendFilesLogic";
import { ChatFooterContent } from "./components/ChatFooterContent/ChatFooterContent";
import { ChatFooterAction } from "./components/ChatFooterAction/ChatFooterAction";
import { EmojiPanel } from "../EmojiPanel/EmojiPanel";

interface Props {
  prevScrollHeightRef: React.RefObject<number>;
  isUserAtBottom: () => boolean;
  chatRef: React.RefObject<HTMLDivElement | null>;
  conversationId: string;
  emojiRef: React.RefObject<HTMLDivElement | null>;
  showEmojis: boolean;
  setShowEmojis: Dispatch<SetStateAction<boolean>>;
  notifyTyping: () => void;
  stopTyping: () => void;
}

export const ChatFooter = ({
  prevScrollHeightRef,
  isUserAtBottom,
  chatRef,
  conversationId,
  emojiRef,
  showEmojis,
  setShowEmojis,
  notifyTyping,
  stopTyping,
}: Props) => {
  const [isMenuShown, setIsMenuShown] = useState<boolean>(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const {
    handleOpenEmojis,
    textRef,
    handleSend,
    resetTextareaHeight,
    handleInput,
    sendConversationMessages,
    inputValue,
    setInputValue,
    handleEmojiClick,
  } = useChatFooterLogic({
    chatRef,
    conversationId,
    prevScrollHeightRef,
    isUserAtBottom,
    emojiRef,
    showEmojis,
    setShowEmojis,
  });
  const {
    startRecording,
    isRecording,
    recordingTime,
    stopAndBuildVoiceMessage,
    buildImageMessage,
    handlePaste,
  } = useSendFilesLogic();

  useOutsideClick({
    isMenuOpen: isMenuShown,
    ref: wrapperRef,
    onOutsideClick: () => setIsMenuShown(false),
  });

  return (
    <Fragment>
      <div className={styles.chatFooter}>
        <ChatFooterContent
          handleOpenEmojis={handleOpenEmojis}
          textRef={textRef}
          wrapperRef={wrapperRef}
          isMenuShown={isMenuShown}
          setIsMenuShown={setIsMenuShown}
          buildImageMessage={buildImageMessage}
          conversationId={conversationId}
          handleSend={handleSend}
          handleInput={handleInput}
          sendConversationMessages={sendConversationMessages}
          inputValue={inputValue}
          setInputValue={setInputValue}
          resetTextareaHeight={resetTextareaHeight}
          notifyTyping={notifyTyping}
          stopTyping={stopTyping}
          handlePaste={handlePaste}
        />

        <ChatFooterAction
          stopAndBuildVoiceMessage={stopAndBuildVoiceMessage}
          sendConversationMessages={sendConversationMessages}
          conversationId={conversationId}
          inputValue={inputValue}
          setInputValue={setInputValue}
          resetTextareaHeight={resetTextareaHeight}
          isRecording={isRecording}
          recordingTime={recordingTime}
          startRecording={startRecording}
        />
      </div>
      <EmojiPanel
        emojiRef={emojiRef}
        showEmojis={showEmojis}
        onEmojiClick={handleEmojiClick}
      />
    </Fragment>
  );
};
