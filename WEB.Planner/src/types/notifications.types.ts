export interface Data {
  invitationStatus: number;
  requesterId: string;
  requesterName: string;
}

export interface GetNotificationsItems {
  id: string;
  userId: string;
  type: number;
  title: string;
  content: string;
  data: string | Data;
  isRead: boolean;
  readAt: string;
  createdAt: string;
  relatedEntityId: string;
  relatedEntityType: string;
  actionUrl: string;
}

export interface GetNotificationsResponse {
  items: GetNotificationsItems[];
  nextCursor: string;
  hasMore: boolean;
}

export interface GetNotificationsCountResponse {
  count: number;
}
