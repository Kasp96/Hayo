import { screen, render } from "@testing-library/react";
import { NotificationsHeader } from "./NotificationsHeader";

jest.mock("@tanstack/react-query", () => ({
  useQueryClient: () => ({ invalidateQueries: jest.fn() }),
}));

describe("NotificationsHeader", () => {
  const setAreNotificationsShown = jest.fn();

  test("properly renders header component with its elements", () => {
    render(
      <NotificationsHeader
        setAreNotificationsShown={setAreNotificationsShown}
      />,
    );
    expect(screen.getByRole("heading")).toHaveTextContent("Notifications");
    expect(
      screen.getByRole("button", { name: /Mark all as read/ }),
    ).toBeInTheDocument();
  });
  
});
