export interface SendChatInvitationRequest {
  addresseeId: string;
}

export interface ContactInvitationResponse {
  id: string;
  requesterId: string;
  addresseeId: string;
  status: number;
  requestedAt: string;
}
