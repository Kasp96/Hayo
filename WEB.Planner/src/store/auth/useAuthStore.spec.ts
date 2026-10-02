import { jwtDecode } from "jwt-decode";
import { useAuthStore } from "./useAuthStore";

jest.mock("jwt-decode", () => ({
  jwtDecode: jest.fn(),
}));

describe("useAuthStore", () => {
  const getItemSpy = jest.spyOn(Storage.prototype, "getItem");
  const setItemSpy = jest.spyOn(Storage.prototype, "setItem");
  const removeItemSpy = jest.spyOn(Storage.prototype, "removeItem");

  afterEach(() => {
    jest.clearAllMocks();
    useAuthStore.setState({ token: null, myUserId: null });
  });

  test("sets myUserId to null when jwtDecode throws", () => {
    (jwtDecode as jest.Mock).mockImplementation(() => {
      throw new Error("InvalidTokenError");
    });

    useAuthStore.getState().setToken("broken-token");

    const { myUserId } = useAuthStore.getState();

    expect(myUserId).toBeNull();
  });

  test("initializes with null token and userId when localStorage is empty", () => {
    const { token, myUserId } = useAuthStore.getState();

    expect(token).toBeNull();
    expect(myUserId).toBeNull();
  });

  test("initializes with token and decoded userId from localStorage", async () => {
    getItemSpy.mockReturnValue("fake-token");

    jest.resetModules();
    jest.doMock("jwt-decode", () => ({
      jwtDecode: jest.fn().mockReturnValue({ sub: "user-123" }),
    }));

    const { useAuthStore: freshStore } = await import("./useAuthStore");
    const { token, myUserId } = freshStore.getState();

    expect(token).toBe("fake-token");
    expect(myUserId).toBe("user-123");
  });

  test("setToken saves token to localStorage and updates state", () => {
    (jwtDecode as jest.Mock).mockReturnValue({ sub: "user-456" });
    useAuthStore.getState().setToken("new-token");

    const { token, myUserId } = useAuthStore.getState();

    expect(setItemSpy).toHaveBeenCalledWith("token", "new-token");
    expect(token).toBe("new-token");
    expect(myUserId).toBe("user-456");
  });

  test("clearToken removes token from localStorage and sets token and myUserId to null", () => {
    useAuthStore.setState({ token: "abc", myUserId: "user-1" });
    useAuthStore.getState().clearToken();

    const { token, myUserId } = useAuthStore.getState();

    expect(removeItemSpy).toHaveBeenCalledWith("token");
    expect(token).toBeNull();
    expect(myUserId).toBeNull();
  });
});
