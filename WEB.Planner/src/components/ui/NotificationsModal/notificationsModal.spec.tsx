import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { screen, render, fireEvent } from "@testing-library/react";
import { NotificationsModal } from "./NotificationsModal";
import { GetNotificationsItems } from "@/types/notifications.types";

describe("NotificationsModal", () => {
  const setAreNotificationsShown = jest.fn();

  const renderComponent = (notifications: GetNotificationsItems[]) => {
    const queryClient = new QueryClient();
    return render(
      <QueryClientProvider client={queryClient}>
        <NotificationsModal
          setAreNotificationsShown={setAreNotificationsShown}
          notifications={notifications}
        />
      </QueryClientProvider>,
    );
  };

  const notifications: GetNotificationsItems[] = [
    {
      id: "notification1",
      title: "Test",
      content: "",
      type: 0,
      isRead: false,
      userId: "",
      createdAt: "",
      readAt: "",
      data: JSON.stringify({ invitationStatus: 0 }),
      relatedEntityId: "",
      relatedEntityType: "",
      actionUrl: "",
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("properly renders modal when nofitications count is greater than 0", () => {
    renderComponent(notifications);

    expect(screen.getByTestId("notificationsBody")).toBeInTheDocument();
  });

  test("properly renders modal when notifications count is equal 0", () => {
    renderComponent([]);

    expect(screen.getByText("No new notifications")).toBeInTheDocument();
  });

  test("does not call onModalClose when the click is inside the modal", () => {
    renderComponent(notifications);

    fireEvent.click(screen.getByText("View all"));
    expect(setAreNotificationsShown).not.toHaveBeenCalled();
  });

  test("calls onModalClose when the click is outside the modal", () => {
    renderComponent(notifications);

    fireEvent.click(document.body);
    expect(setAreNotificationsShown).toHaveBeenCalledWith(false);
  });

  test("does not call onModalClose after unmount when clicking outside", () => {
    const { unmount } = renderComponent(notifications);
    unmount();

    fireEvent.click(document.body);
    expect(setAreNotificationsShown).not.toHaveBeenCalled();
  });
});
