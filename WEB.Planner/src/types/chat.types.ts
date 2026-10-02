export interface Participants {
  userId: string;
  name: string;
  age: number;
  presignedAvatarUrl: string;
}

export interface LastMessageReadStatus {
  userId: string;
  hasRead: boolean;
  readAt: string | null;
}

export interface Conversation {
  id: string;
  type: number;
  title: string;
  lastMessageAt: string | null;
  lastMessageSenderId: string;
  lastMessageType: number;
  preview?: string;
  participants: Participants[];
  lastMessageReadStatus: LastMessageReadStatus[];
  createdAt: string;
}

export interface PostConversationRequest {
  type: number;
  title: string;
  firstId: string;
  secondId: string;
}

export interface PostConversationResponse {
  id: string;
  type: number;
  title: string;
  createdAt: string;
  lastMessageAt: string | null;
  participantsIds: string[];
}

export interface Attachment {
  fileGuid: string;
  fileName: string;
  fileSize: number;
  contentType: string;
  durationMs: number;
  preSignedUrl: string;
}

export interface ReadBy {
  userId: string;
  readAt: string;
}

export interface Items {
  id: string;
  conversationId: string;
  senderId: string;
  clientMessageId: string;
  type: number;
  content: string;
  attachment: Attachment | null;
  sentAt: string;
  readBy: ReadBy[];
}

export interface VoiceAndImageMessage {
  clientMessageId: string;
  formData: FormData;
}

export interface Messages {
  items: Items[];
  nextBeforeCursor: string;
  nextAfterCursor: string;
}

export interface PostMessagesRequest {
  conversationId: string;
  clientMessageId: string;
  content: string | FormData;
}

export interface PostMessages {
  id: string;
  conversationId: string;
  senderId: string;
  clientMessageId: string;
  type: number;
  content: string;
  attachment: Attachment | null;
  sentAt: string;
  readBy: ReadBy[];
}
