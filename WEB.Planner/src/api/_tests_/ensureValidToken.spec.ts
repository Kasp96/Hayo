jest.mock("jwt-decode", () => ({
  jwtDecode: jest.fn(),
}));

jest.mock("@/api/refreshToken", () => ({
  refreshToken: jest.fn(),
}));

import { jwtDecode } from "jwt-decode";
import { refreshToken } from "../refreshToken";
import { useAuthStore } from "@/store/auth/useAuthStore";
import { ensureValidToken } from "../ensureValidToken";
import { __resetRefreshPromise } from "../ensureValidToken";

describe("ensureValidToken", () => {
  afterEach(() => {
    jest.clearAllMocks();
    __resetRefreshPromise();
    useAuthStore.setState({ token: null, myUserId: null });
  });

  test("throw error if there is no token", () => {
    useAuthStore.getState().clearToken();
    expect(ensureValidToken()).rejects.toThrow("No token");
  });

  test("throw error if token has no expiration", () => {
    useAuthStore.setState({
      token: "newToken",
      myUserId: "user-123",
    });
    (jwtDecode as jest.Mock).mockReturnValue({ sub: "user-123" });

    expect(ensureValidToken()).rejects.toThrow("Token has no expiration");
  });

  test("return token if token is still valid", async () => {
    const futureExp = Math.floor(Date.now() / 1000) + 1000;

    useAuthStore.setState({
      token: "newToken",
      myUserId: "user-123",
    });

    (jwtDecode as jest.Mock).mockReturnValue({
      exp: futureExp,
      sub: "user-123",
    });

    await expect(ensureValidToken()).resolves.toBe("newToken");
  });

  test("returns a new token after refreshing an expired access token", async () => {
    const pastExp = Math.floor(Date.now() / 1000) - 1000;

    useAuthStore.setState({
      token: "oldToken",
      myUserId: "user-123",
    });

    (jwtDecode as jest.Mock).mockReturnValue({
      exp: pastExp,
      sub: "user-123",
    });

    (refreshToken as jest.Mock).mockResolvedValue({
      accessToken: "newToken",
    });

    await expect(ensureValidToken()).resolves.toBe("newToken");
  });

  test("throw error if refresh failed", async () => {
    const pastExp = Math.floor(Date.now() / 1000) - 1000;

    useAuthStore.setState({
      token: "oldToken",
      myUserId: "user-123",
    });

    (jwtDecode as jest.Mock).mockReturnValue({
      exp: pastExp,
      sub: "user-123",
    });

    (refreshToken as jest.Mock).mockResolvedValue({});

    await expect(ensureValidToken()).rejects.toThrow("Refresh failed");
    const { token, myUserId } = useAuthStore.getState();
    expect(token).toBeNull();
    expect(myUserId).toBeNull();
  });
});
