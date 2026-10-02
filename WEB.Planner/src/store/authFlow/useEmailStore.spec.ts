import { useEmailStore } from "./useEmailStore";

describe("useEmailStore", () => {
  afterEach(() => {
    useEmailStore.setState({ email: "" });
  });

  test("has empty email by default", () => {
    const { email } = useEmailStore.getState();

    expect(email).toBe("");
  });

  test("setEmail updates email", () => {
    useEmailStore.getState().setEmail("test@example.com");

    const { email } = useEmailStore.getState();
    expect(email).toBe("test@example.com");
  });

  test("clearEmail clears email", () => {
    useEmailStore.getState().setEmail("test@example.com");

    useEmailStore.getState().clearEmail();

    const { email } = useEmailStore.getState();
    expect(email).toBe("");
  });
});
