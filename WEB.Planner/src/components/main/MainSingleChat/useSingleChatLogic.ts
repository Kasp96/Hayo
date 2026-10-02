import React, { useEffect, useState, useCallback, useRef } from "react";
import { getConversationMessages } from "@/api/conversations";
import { useSingleChatSocket } from "./useSingleChatSocket";
import { useAuthStore } from "@/store/auth/useAuthStore";
import { handleApiError } from "@/utils/apiErrorHandler";

interface Cursor {
  nextCursor: string;
  afterCursor: string;
}

export const useSingleChatLogic = (conversationId: string) => {
  const { myUserId } = useAuthStore();
  const [limit, setLimit] = useState<number>(20);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showEmojis, setShowEmojis] = useState<boolean>(false);
  const emojiRef = useRef<HTMLDivElement | null>(null);
  const prevScrollHeightRef = useRef(0);
  const [cursors, setCursors] = useState<Cursor | null>(null);

  const {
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
  } = useSingleChatSocket(conversationId);
  const messagesRef = useRef(messages);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const loadConversationMessages = useCallback(async () => {
    try {
      const data = await getConversationMessages(conversationId, limit);
      setCursors({
        nextCursor: data.nextBeforeCursor,
        afterCursor: data.nextAfterCursor,
      });

      setMessages((prev) => {
        if (chatRef.current && prev.length) {
          prevScrollHeightRef.current = chatRef.current.scrollHeight;
        }

        const combined = [...data.items, ...prev];
        const unique = Array.from(
          new Map(combined.map((m) => [m.clientMessageId, m])).values(),
        );

        unique.sort(
          (a, b) => new Date(a.sentAt).getTime() - new Date(b.sentAt).getTime(),
        );
        return unique;
      });
    } catch (err) {
      handleApiError(err);
    }
  }, [conversationId, limit, setMessages, chatRef]);

  useEffect(() => {
    if (!conversationId) return;
    loadConversationMessages();
  }, [conversationId, loadConversationMessages]);

  useEffect(() => {
    if (!chatRef.current) return;
    chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [conversationId, chatRef]);

  const markVisibleMessagesAsRead = useCallback(() => {
    if (!isReadyRef.current) return;
    if (!messages.length || !isUserAtBottom()) return;

    const unread = messages.filter(
      (m) =>
        m.senderId !== myUserId &&
        !m.readBy?.some((r) => r.userId === myUserId),
    );

    if (!unread.length) return;

    const lastUnreadId = unread.at(-1)!.id;
    markAsReadUpTo(conversationId, lastUnreadId);
  }, [
    isReady,
    messages,
    myUserId,
    conversationId,
    isUserAtBottom,
    markAsReadUpTo,
  ]);

  useEffect(() => {
    markVisibleMessagesAsRead();
  }, [isReady, messages, markVisibleMessagesAsRead]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;

    if (scrollHeight - (scrollTop + clientHeight) < 150) {
      setShowNewMsgButton(false);
      markVisibleMessagesAsRead();
    }

    if (
      scrollTop === 0 &&
      cursors?.nextCursor !== null &&
      cursors?.afterCursor !== null
    ) {
      setIsLoading(true);
      setTimeout(() => {
        setLimit((l) => l + 5);
        setIsLoading(false);
      }, 400);
    }
  };

  useEffect(() => {
    onBeforeDisconnectRef.current = () => {
      const unread = messagesRef.current.filter(
        (m) =>
          m.senderId !== myUserId &&
          !m.readBy?.some((r) => r.userId === myUserId),
      );
      if (!unread.length) return;
      const lastUnreadId = unread.at(-1)!.id;
      return markAsReadUpTo(conversationId, lastUnreadId);
    };
  }, [myUserId, conversationId, markAsReadUpTo]);

  return {
    chatRef,
    newMsgRef,
    messages,
    isLoading,
    handleScroll,
    showNewMsgButton,
    setShowNewMsgButton,
    prevScrollHeightRef,
    isUserAtBottom,
    showEmojis,
    setShowEmojis,
    emojiRef,
    notifyTyping,
    stopTyping,
    isTyping,
  };
};
