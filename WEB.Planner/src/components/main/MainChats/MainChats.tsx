import { useCallback, useState, SetStateAction } from "react";
import { Navigate } from "react-router-dom";
import styles from "./MainChats.module.css";
import { Conversation, Participants } from "@/types";
import { MainSingleChat } from "../MainSingleChat/MainSingleChat";
import { Loader } from "../../ui/Loader/Loader";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter } from "@fortawesome/free-solid-svg-icons";
import { useMainChatLogic } from "./useMainChatsLogic";
import { useAuthStore } from "@/store/auth/useAuthStore";
import { VIEWS } from "@/constants/mainSections";
import { calculateLastMessageTime } from "@/utils/calculateLastMessageTime";
import { convertHttpsToHttp } from "@/utils/convertHttpsToHttp";

interface Props {
  setView: (view: keyof typeof VIEWS) => void;
  openProfile: (userId: string | undefined) => void;
}

export interface ActiveChat {
  id: string;
  secondUser: Participants | undefined;
}

export const MainChats = ({ setView, openProfile }: Props) => {
  const [activeChat, setActiveChat] = useState<ActiveChat | null>(null);
  const { token, myUserId: currentUserId } = useAuthStore();

  const { conversationsList, truncate, isLoading, markConversationAsRead } =
    useMainChatLogic(currentUserId);

  const handleSetActiveChat = useCallback(
    (value: SetStateAction<ActiveChat | null>) => {
      const resolved = typeof value === "function" ? value(activeChat) : value;
      if (resolved === null && activeChat) {
        markConversationAsRead(activeChat.id);
      }
      setActiveChat(resolved);
    },
    [activeChat, markConversationAsRead],
  );

  if (!token) {
    return <Navigate to="/" replace />;
  }

  const handleOpenChat = (
    conversation: Conversation,
    secondUser: Participants | undefined,
  ) => {
    conversation.lastMessageReadStatus?.forEach((s) => {
      if (s.userId === currentUserId) {
        s.hasRead = true;
        s.readAt = new Date().toISOString();
      }
    });

    setActiveChat({
      id: conversation.id,
      secondUser,
    });

    setView(VIEWS.SINGLE_CHAT);
  };

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : conversationsList.length === 0 ? (
        <h2 className={styles.notFound}>No conversations!</h2>
      ) : activeChat ? (
        <MainSingleChat
          conversationId={activeChat.id}
          secondUser={activeChat.secondUser}
          setActiveChat={handleSetActiveChat}
          setView={setView}
          truncate={truncate}
          openProfile={openProfile}
        />
      ) : (
        <div className={styles.chatsSection}>
          <div className={styles.chatsHeader}>
            <FontAwesomeIcon icon={faFilter} />
          </div>

          <div className={styles.chatsBody}>
            {conversationsList.map((conversation: Conversation) => {
              const otherUser = conversation.participants.find(
                (p) => p.userId !== currentUserId,
              );

              const isUnread = conversation.lastMessageReadStatus?.some(
                (status) =>
                  status.userId === currentUserId &&
                  status.hasRead === false &&
                  conversation.lastMessageSenderId !== currentUserId,
              );

              const lastSenderId =
                conversation.lastMessageSenderId === currentUserId;
              const isTextLike =
                conversation.lastMessageType === 0 ||
                conversation.lastMessageType == null;

              return (
                <div
                  onClick={() => {
                    handleOpenChat(conversation, otherUser);
                    setView(VIEWS.MAIN);
                  }}
                  key={conversation.id}
                  className={styles.chat}
                >
                  <img src={convertHttpsToHttp(otherUser?.presignedAvatarUrl)} alt="user avatar" />
                  <div>
                    <h3>{otherUser?.name}</h3>
                    <p className={styles.primaryTag}>Yoga</p>
                    <p
                      className={`${styles.lastMessage} ${
                        isUnread ? styles.unread : ""
                      }`}
                    >
                      {conversation.preview === null ? (
                        "Say hello! 👋"
                      ) : (
                        <>
                          {lastSenderId ? "You: " : `${otherUser?.name}: `}
                          {isTextLike && truncate(conversation.preview, 35)}
                        </>
                      )}

                      {conversation.lastMessageType === 1 && (
                        <span>📷 Image</span>
                      )}
                      {conversation.lastMessageType === 2 && (
                        <span>🎤 Voice message</span>
                      )}
                    </p>
                  </div>
                  <p className={styles.seen}>
                    {calculateLastMessageTime(conversation.lastMessageAt) ||
                      calculateLastMessageTime(conversation.createdAt)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};
