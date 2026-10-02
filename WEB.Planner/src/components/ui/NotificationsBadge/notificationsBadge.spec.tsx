import { screen, render } from "@testing-library/react";
import { NotificationsBadge } from "./NotificationsBadge";

const useNotificationsStoreMock = jest.fn();

jest.mock("../../../store/notifications/useNotificationsStore", () => ({
  useNotificationsStore: (selector: (state: { count: number }) => any) =>
    selector(useNotificationsStoreMock()),
}));

describe("NotificationsBadge", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    useNotificationsStoreMock.mockReturnValue({
      count: 3,
    });
  });

  test("properly renders badge with count less than 99", () => {
    render(<NotificationsBadge count={3} />);
    expect(screen.getByTestId("count")).toHaveTextContent("3");
  });

  test("properly renders badge with count greather than 99", () => {
    useNotificationsStoreMock.mockReturnValue({
      count: 150,
    });
    render(<NotificationsBadge count={150} />);
    expect(screen.getByTestId("count")).toHaveTextContent("99+");
  });

  test("does not render badge when the count is equal 0", () => {
    useNotificationsStoreMock.mockReturnValue({
      count: 0,
    });

    render(<NotificationsBadge count={0} />);

    expect(screen.queryByTestId("count")).not.toBeInTheDocument();
  });
});
