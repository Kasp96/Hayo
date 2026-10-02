import React, {
  Dispatch,
  SetStateAction,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { postConversationMessages } from "@/api/conversations";
import { handleApiError } from "@/utils/apiErrorHandler";

interface Props {
  chatRef: React.RefObject<HTMLDivElement | null>;
  conversationId: string;
  prevScrollHeightRef: React.MutableRefObject<number>;
  isUserAtBottom: () => boolean;
  emojiRef: React.RefObject<HTMLDivElement | null>;
  showEmojis: boolean;
  setShowEmojis: Dispatch<SetStateAction<boolean>>;
}

export const useChatFooterLogic = ({
  chatRef,
  conversationId,
  prevScrollHeightRef,
  isUserAtBottom,
  emojiRef,
  showEmojis,
  setShowEmojis,
}: Props) => {
  const [inputValue, setInputValue] = useState<string>("");
  const textRef = useRef<HTMLTextAreaElement>(null);
  const initialLoadDone = useRef(false);
  const justSentMessageRef = useRef(false);

  useEffect(() => {
    if (!emojiRef.current) return;
    emojiRef.current.scrollTop = 0;
  }, [emojiRef, showEmojis]);

  useLayoutEffect(() => {
    if (!chatRef.current) return;

    if (prevScrollHeightRef.current) {
      const diff = chatRef.current.scrollHeight - prevScrollHeightRef.current;
      chatRef.current.scrollTop = diff;
      prevScrollHeightRef.current = 0;
      return;
    }

    if (!initialLoadDone.current) {
      const el = chatRef.current;
      if (el.scrollHeight > el.clientHeight) {
        el.scrollTop = el.scrollHeight;
        initialLoadDone.current = true;
        justSentMessageRef.current = false;
      }
      return;
    }

    if (justSentMessageRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
      justSentMessageRef.current = false;
      return;
    }

    if (isUserAtBottom()) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [prevScrollHeightRef, chatRef, isUserAtBottom]);

  const handleOpenEmojis = () => {
    setShowEmojis((prev) => !prev);
    textRef.current?.focus();
  };

  const resetTextareaHeight = () => {
    const el = textRef.current;
    if (!el) return;
    el.style.height = "40px";
  };

  const handleInput = () => {
    const el = textRef.current;
    if (!el) return;
    el.style.height = "40px";
    el.style.height = el.scrollHeight + "px";
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  };

  const handleSend = (content: string) => {
    sendConversationMessages(conversationId, crypto.randomUUID(), content);
  };

  const sendConversationMessages = async (
    conversationId: string,
    clientMessageId: string,
    content: string | FormData,
  ) => {
    try {
      justSentMessageRef.current = true;
      await postConversationMessages({
        conversationId,
        clientMessageId,
        content,
      });
      setShowEmojis(false);
    } catch (err) {
      handleApiError(err)
    }
  };
  const handleEmojiClick = (emoji: string) => {
    setInputValue((prev) => prev + emoji);
    textRef.current?.focus()
  };

  return {
    textRef,
    handleOpenEmojis,
    resetTextareaHeight,
    handleInput,
    handleSend,
    sendConversationMessages,
    inputValue,
    setInputValue,
    handleEmojiClick
  };
};
