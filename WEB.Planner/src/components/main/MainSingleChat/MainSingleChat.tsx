import { Dispatch, SetStateAction } from "react";
import { Participants } from "@/types";
import { ActiveChat } from "../MainChats/MainChats";
import styles from "./MainSingleChat.module.css";
import { VIEWS } from "@/constants/mainSections";
import { ChatHeader } from "./components/ChatHeader/ChatHeader";
import { ChatBody } from "./components/ChatBody/ChatBody";
import { ChatFooter } from "./components/ChatFooter/ChatFooter";
import { useSingleChatLogic } from "./useSingleChatLogic";

interface Props {
  conversationId: string;
  secondUser: Participants | undefined;
  setActiveChat: Dispatch<SetStateAction<ActiveChat | null>>;
  setView: (view: keyof typeof VIEWS) => void;
  truncate: (text: string, maxLength: number) => string;
  openProfile: (userId: string | undefined) => void;
}

export const MainSingleChat = ({
  conversationId,
  secondUser,
  setActiveChat,
  setView,
  truncate,
  openProfile,
}: Props) => {
  const { name = "", presignedAvatarUrl = "", userId } = secondUser ?? {};

  const {
    emojiRef,
    showEmojis,
    setShowEmojis,
    chatRef,
    messages,
    isLoading,
    handleScroll,
    showNewMsgButton,
    setShowNewMsgButton,
    prevScrollHeightRef,
    isUserAtBottom,
    notifyTyping,
    stopTyping,
    isTyping,
  } = useSingleChatLogic(conversationId);

  return (
    <div className={styles.chatContainer}>
      {showNewMsgButton && (
        <button
          onClick={() => {
            if (chatRef.current) {
              chatRef.current.scrollTop = chatRef.current.scrollHeight;
            }
            setShowNewMsgButton(false);
          }}
          className={styles.newMsgButton}
        >
          New message ↓
        </button>
      )}

      <ChatHeader
        userId={userId}
        name={name}
        setActiveChat={setActiveChat}
        setView={(view: keyof typeof VIEWS) => setView(view)}
        presignedAvatarUrl={presignedAvatarUrl}
        VIEWS={VIEWS}
        truncate={truncate}
        openProfile={openProfile}
      />
      <ChatBody
        handleScroll={handleScroll}
        chatRef={chatRef}
        isLoading={isLoading}
        messages={messages}
        isTyping={isTyping}
      />
      <ChatFooter
        emojiRef={emojiRef}
        showEmojis={showEmojis}
        setShowEmojis={setShowEmojis}
        chatRef={chatRef}
        conversationId={conversationId}
        prevScrollHeightRef={prevScrollHeightRef}
        isUserAtBottom={isUserAtBottom}
        notifyTyping={notifyTyping}
        stopTyping={stopTyping}
      />
    </div>
  );
};
