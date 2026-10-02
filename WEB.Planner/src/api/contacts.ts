import { BACK_END_URL, endpoints } from "@/constants/api";
import { authFetch } from "./authFetch";
import {
  SendChatInvitationRequest,
  ContactInvitationResponse,
} from "@/types/contacts.types";
import { postConversation } from "./conversations";
import toast from "react-hot-toast";
import { ApiError } from "./apiError";

export async function postChatInvitation({
  addresseeId,
}: SendChatInvitationRequest): Promise<ContactInvitationResponse> {
  try {
    const res = await authFetch(`${BACK_END_URL}/${endpoints.contacts}`, {
      method: "POST",
      headers: {
        accept: "*/*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ addresseeId }),
    });
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Send Invitation error", res.status, errorBody);
    }
    toast.success("Invitation has been sent!", {
      id: "invitation",
      position: "bottom-center",
      duration: 800,
      style: {
        marginBottom: "100px",
      },
    });
    const data: ContactInvitationResponse = await res.json();
    return data;
  } catch (err) {
    toast.error("Failed to send invitation.", {
      id: "invitation",
      position: "bottom-center",
      duration: 800,
      style: {
        marginBottom: "100px",
      },
    });
    throw err;
  }
}

export async function acceptChatInvitation(
  id: string,
  myId: string | null,
): Promise<ContactInvitationResponse> {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.contacts}/${id}/accept`,
      {
        method: "POST",
        body: id,
      },
    );

    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Accept Invitation error", res.status, errorBody);
    }
    const data: ContactInvitationResponse = await res.json();
    await postConversation({
      type: 0,
      title: "0",
      firstId: data.requesterId ?? "",
      secondId: myId ?? "",
    });
    return data;
  } catch (err) {
    throw err;
  }
}
export async function rejectChatInvitation(
  id: string,
): Promise<ContactInvitationResponse> {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.contacts}/${id}/reject`,
      {
        method: "POST",
        body: id,
      },
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Reject Invitation error", res.status, errorBody);
    }
    const data: ContactInvitationResponse = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}
