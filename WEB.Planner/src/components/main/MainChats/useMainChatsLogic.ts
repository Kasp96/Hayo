import { useEffect, useState } from "react";
import { Conversation } from "@/types";
import * as signalR from "@microsoft/signalr";
import { getConversations } from "@/api/conversations";
import { ensureValidToken } from "@/api/ensureValidToken";
import { handleApiError } from "@/utils/apiErrorHandler";

export const useMainChatLogic = (currentUserId: string | null) => {
  const [conversationsList, setConversationsList] = useState<Conversation[]>(
    [],
  );
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    loadConversations();
  }, [currentUserId]);

  useEffect(() => {
    if (isMounted) return;
    setIsMounted(true);

    const connection = new signalR.HubConnectionBuilder()
      .withUrl("https://localhost:7178/hubs/chat", {
        accessTokenFactory: () => ensureValidToken(),
      })
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    connection.on("ConversationCreated", () => {
      loadConversations();
    });

    connection.on("ConversationBumped", (payload) => {
      setConversationsList((prev) => {
        const index = prev.findIndex((c) => c.id === payload.conversationId);

        if (index === -1) {
          loadConversations();
          return prev;
        }

        const prevConv = prev[index];
        const lastMessage = payload.lastMessage ?? {};

        const payloadType =
          lastMessage.messageType ??
          lastMessage.type ??
          lastMessage.lastMessageType;

        const hasPreviewText =
          typeof lastMessage.preview === "string" &&
          lastMessage.preview.trim().length > 0;

        const lastMessageType =
          payloadType ?? (hasPreviewText ? 0 : prevConv.lastMessageType);

        const currentStatuses = prevConv.lastMessageReadStatus ?? [];

        let updatedStatuses = currentStatuses;

        if (lastMessage.senderId !== currentUserId) {
          const existing = currentStatuses.find(
            (s) => s.userId === currentUserId,
          );

          if (existing) {
            updatedStatuses = currentStatuses.map((s) =>
              s.userId === currentUserId
                ? { ...s, hasRead: false, readAt: null }
                : s,
            );
          } else {
            updatedStatuses = [
              ...currentStatuses,
              {
                userId: currentUserId!,
                hasRead: false,
                readAt: null,
              },
            ];
          }
        }

        const updatedConversation = {
          ...prevConv,
          preview: lastMessage.preview ?? prevConv.preview,
          lastMessageAt:
            lastMessage.createdAt ??
            lastMessage.sentAt ??
            prevConv.lastMessageAt,
          lastMessageSenderId:
            lastMessage.senderId ?? prevConv.lastMessageSenderId,
          lastMessageType,
          lastMessageReadStatus: updatedStatuses,
        };

        return [
          updatedConversation,
          ...prev.filter((c) => c.id !== payload.conversationId),
        ];
      });
    });

    connection.on("MessageCreated", () => {
      loadConversations();
    });

    connection.start().catch((err) => {
      if (isMounted) console.error("Failed to connect:", err);
    });

    return () => {
      setIsMounted(false);
      connection.stop();
    };
  }, [currentUserId]);

  useEffect(() => {
    const handler = (e: any) => {
      const payload = e.detail;

      if (payload.userId !== currentUserId) return;

      setConversationsList((prev) =>
        prev.map((conv) => {
          if (conv.id !== payload.conversationId) return conv;

          const currentStatuses = conv.lastMessageReadStatus ?? [];

          const existingIndex = currentStatuses.findIndex(
            (s) => s.userId === payload.userId,
          );

          let updatedStatuses;

          if (existingIndex !== -1) {
            updatedStatuses = currentStatuses.map((s) =>
              s.userId === payload.userId
                ? { ...s, hasRead: true, readAt: payload.readAt }
                : s,
            );
          } else {
            updatedStatuses = [
              ...currentStatuses,
              {
                userId: payload.userId,
                hasRead: true,
                readAt: payload.readAt,
              },
            ];
          }

          return {
            ...conv,
            lastMessageReadStatus: updatedStatuses,
          };
        }),
      );
    };

    window.addEventListener("conversation-read", handler);

    return () => {
      window.removeEventListener("conversation-read", handler);
    };
  }, []);

  const loadConversations = async () => {
    try {
      const data = await getConversations(20);
      const sorted = data.sort((a, b) => {
        const dateA = new Date(a.lastMessageAt || a.createdAt);
        const dateB = new Date(b.lastMessageAt || b.createdAt);

        return dateB.getTime() - dateA.getTime();
      });

      setConversationsList(sorted);
    } catch (err) {
      handleApiError(err);
    }
    setIsLoading(false);
  };

  const truncate = (text: string | undefined, maxLength: number): string => {
    if (!text) return "";
    return text.length > maxLength
      ? text.substring(0, maxLength) + "..."
      : text;
  };

  const markConversationAsRead = (conversationId: string) => {
    setConversationsList((prev) =>
      prev.map((conv) => {
        if (conv.id !== conversationId) return conv;
        return {
          ...conv,
          lastMessageReadStatus: conv.lastMessageReadStatus?.map((s) =>
            s.userId === currentUserId
              ? { ...s, hasRead: true, readAt: new Date().toISOString() }
              : s,
          ),
        };
      }),
    );
  };

  return {
    conversationsList,
    loadConversations,
    truncate,
    isLoading,
    markConversationAsRead,
  };
};
