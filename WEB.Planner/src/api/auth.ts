import { AuthResponse, ForgotPassResponse, ResetPassResponse } from "@/types";
import { BACK_END_URL, endpoints } from "../constants/api";
import { ApiError } from "./apiError";

export async function auth(
  email: string,
  password: string,
  endpoint: string,
): Promise<AuthResponse> {
  const res = await fetch(`${BACK_END_URL}/${endpoint}`, {
    method: "POST",
    credentials: "include",
    headers: {
      accept: "*/*",
      "Content-Type": "application/json",
    },

    body: JSON.stringify({ email: email, password: password }),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw {
      message:
        errorData.errors?.[0]?.description ||
        errorData.detail ||
        errorData.message,
      status: res.status,
      code: errorData.title,
    };
  }
  const body: string = await res.json();
  return { status: res.status, data: body };
}

export async function forgotPass(email: string): Promise<ForgotPassResponse> {
  const res = await fetch(`${BACK_END_URL}/${endpoints.forgot}`, {
    method: "POST",
    headers: { accept: "*/*", "Content-Type": "application/json" },
    body: JSON.stringify({ email: email }),
  });

  let data = null;
  if (res.status !== 204) {
    data = await res.json();
  }
  if (!res.ok) {
    throw { status: res.status, error: data };
  }
  return { status: res.status };
}

export async function resetPass(
  userId: string,
  token: string,
  newPassword: string,
): Promise<ResetPassResponse> {
  const res = await fetch(`${BACK_END_URL}/${endpoints.reset}`, {
    method: "POST",
    headers: { accept: "*/*", "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: userId,
      token: token,
      newPassword: newPassword,
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    const errorBody = await res.text();
    throw new ApiError("Reset Pass error", res.status, errorBody);
  }
  return { status: res.status, details: data.detail };
}

export async function verify(uid: string, token: string): Promise<Response> {
  const res = await fetch(`${BACK_END_URL}/${endpoints.verify}`, {
    method: "POST",
    headers: { accept: "*/*", "Content-Type": "application/json" },
    body: JSON.stringify({
      uid: uid,
      token: token,
    }),
  });
  if (!res.ok) {
    const data = await res.json();
    throw data;
  }
  return res;
}
export async function resendVerify(email: string): Promise<Response> {
  const res = await fetch(`${BACK_END_URL}/${endpoints.resend}`, {
    method: "POST",
    headers: { accept: "*/*", "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
    }),
  });
  if (!res.ok) {
    const data = await res.json();
    throw data;
  }
  return res;
}
