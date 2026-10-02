import { useEffect, useRef, useState, useCallback } from "react";
import { Items } from "@/types";
import * as signalR from "@microsoft/signalr";
import { useAuthStore } from "@/store/auth/useAuthStore";
import { ensureValidToken } from "@/api/ensureValidToken";

export const useSingleChatSocket = (conversationId: string) => {
  const { myUserId } = useAuthStore();
  const [messages, setMessages] = useState<Items[]>([]);
  const [showNewMsgButton, setShowNewMsgButton] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const newMsgRef = useRef<Items | null>(null);
  const chatRef = useRef<HTMLDivElement | null>(null);
  const connectionRef = useRef<signalR.HubConnection | null>(null);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isReady, setIsReady] = useState<boolean>(false);
  const isReadyRef = useRef<boolean>(false);
  const onBeforeDisconnectRef = useRef<(() => Promise<void> | void) | null>(
    null,
  );

  useEffect(() => {
    if (!conversationId) return;

    const connection = new signalR.HubConnectionBuilder()
      .withUrl("https://localhost:7178/hubs/chat", {
        accessTokenFactory: () => ensureValidToken(),
      })
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    connectionRef.current = connection;

    connection.on(
      "UserTyping",
      (payload: { userId: string; isTyping: boolean }) => {
        setIsTyping(payload.isTyping);
      },
    );

    connection.on("MessageCreated", (msg: Items) => {
      newMsgRef.current = msg;

      setMessages((prev) => {
        const exists = prev.some(
          (m) => m.clientMessageId === msg.clientMessageId,
        );
        if (exists) return prev;
        return [...prev, msg];
      });

      if (msg.senderId !== myUserId && !isUserAtBottom()) {
        setShowNewMsgButton(true);
      }
    });

    connection.on("MessagesRead", (data) => {
      setMessages((prev) =>
        prev.map((msg) => {
          if (!data.messageIds.includes(msg.id)) return msg;

          const alreadyRead = msg.readBy?.some((r) => r.userId === data.userId);
          if (alreadyRead) return msg;

          return {
            ...msg,
            readBy: [
              ...(msg.readBy ?? []),
              { userId: data.userId, readAt: data.readAt },
            ],
          };
        }),
      );

      window.dispatchEvent(
        new CustomEvent("conversation-read", { detail: data }),
      );
    });

    connection.on("ConversationBumped", () => {});

    connection
      .start()
      .then(async () => {
        await connection.invoke("JoinConversation", conversationId);
        isReadyRef.current = true;
        setIsReady(true);
      })
      .catch(console.error);

    return () => {
      const pendingRead = onBeforeDisconnectRef.current?.();
      isReadyRef.current = false;
      setIsReady(false);
      connectionRef.current = null;
      Promise.resolve(pendingRead).finally(() => connection.stop());
    };
  }, [conversationId, myUserId]);

  const isUserAtBottom = () => {
    if (!chatRef.current) return false;
    const { scrollTop, scrollHeight, clientHeight } = chatRef.current;
    return scrollHeight - (scrollTop + clientHeight) < 150;
  };

  const markAsReadUpTo = useCallback(
    (conversationId: string, messageId: string): Promise<void> => {
      if (!connectionRef.current || !isReadyRef.current) {
        return Promise.resolve();
      }

      return connectionRef.current
        .invoke("MarkAllAsReadUpTo", conversationId, messageId)
        .catch((e) => console.error("[SOCKET] MarkAllAsReadUpTo error", e));
    },
    [isReadyRef],
  );

  const stopTyping = useCallback(() => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = null;
    }
    if (!connectionRef.current || !isReadyRef.current) return;
    connectionRef.current
      .invoke("StopTyping", conversationId)
      .catch((e) => console.error("[SOCKET] StopTyping error", e));
  }, [conversationId, isReadyRef]);

  const notifyTyping = useCallback(() => {
    if (!connectionRef.current || !isReadyRef.current) return;

    connectionRef.current
      .invoke("StartTyping", conversationId)
      .catch((e) => console.error("[SOCKET] StartTyping error", e));

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      stopTyping();
    }, 2500);
  }, [conversationId, isReadyRef, stopTyping]);

  return {
    chatRef,
    newMsgRef,
    messages,
    setMessages,
    isUserAtBottom,
    showNewMsgButton,
    setShowNewMsgButton,
    markAsReadUpTo,
    notifyTyping,
    stopTyping,
    isTyping,
    isReadyRef,
    isReady,
    onBeforeDisconnectRef,
  };
};
