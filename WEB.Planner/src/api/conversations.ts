import {
  Conversation,
  Messages,
  PostConversationRequest,
  PostConversationResponse,
  PostMessages,
  PostMessagesRequest,
} from "@/types";
import { BACK_END_URL, endpoints } from "../constants/api";
import { authFetch } from "./authFetch";
import { ApiError } from "./apiError";

export async function getConversations(limit: number): Promise<Conversation[]> {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.conversations}?Limit=${limit}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Get Conversations error", res.status, errorBody);
    }
    const data: Conversation[] = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}
export async function getConversationMessages(
  conversationId: string,
  limit: number,
): Promise<Messages> {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.conversations}/${conversationId}/messages?Limit=${limit}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError(
        "Get Conversation messages error",
        res.status,
        errorBody,
      );
    }
    const data: Messages = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function postConversation(
  request: PostConversationRequest,
): Promise<PostConversationResponse> {
  const { type, title, firstId, secondId } = request;

  try {
    const res = await authFetch(`${BACK_END_URL}/${endpoints.conversations}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        type: type,
        title: title,
        participantIds: [firstId, secondId],
      }),
    });

    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Post Conversation error", res.status, errorBody);
    }
    const data: PostConversationResponse = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function postConversationMessages(
  request: PostMessagesRequest,
): Promise<PostMessages> {
  const { conversationId, clientMessageId, content } = request;
  let body;

  if (content instanceof FormData) {
    body = content;
  } else {
    body = new FormData();
    body.append("clientMessageId", clientMessageId);
    body.append("type", "0");
    body.append("content", content);
  }

  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.conversations}/${conversationId}/messages`,
      {
        method: "POST",
        body: body,
      },
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError(
        "Post Conversation Messages error",
        res.status,
        errorBody,
      );
    }
    const data: PostMessages = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}
