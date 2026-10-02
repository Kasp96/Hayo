import { screen, render, fireEvent } from "@testing-library/react";
import { NotificationItem } from "./NotificationItem";
import styles from "../NotificationItem/NotificationItem.module.css";
import { readSingleNotification } from "@/api/notifications";

jest.mock("@tanstack/react-query", () => ({
  useQueryClient: () => ({ invalidateQueries: jest.fn() }),
}));

jest.mock("@/api/notifications", () => ({
  readSingleNotification: jest.fn(),
}));

jest.mock("@/store/auth/useAuthStore", () => ({
  useAuthStore: () => ({
    myUserId: "1",
  }),
}));

describe("NotificationItem", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const dataMock = {
    invitationStatus: 1,
    requesterId: "1",
    requesterName: "name",
  };

  const notificationMock = {
    id: "1",
    userId: "11",
    type: 1,
    title: "title",
    content: "content",
    data: dataMock,
    isRead: false,
    readAt: "17.02.2026",
    createdAt: "16.02.2026",
    relatedEntityId: "123",
    relatedEntityType: "1",
    actionUrl: "url",
  };

  test("properly renders component with its elements", () => {
    render(<NotificationItem notification={notificationMock} />);

    expect(screen.getByAltText("notification avatar")).toBeInTheDocument();
    expect(screen.getByTestId("notificationTitle")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Accept" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Decline" })).toBeInTheDocument();
  });

  test("renders notificationTitle paragraph when a user accepted the request", () => {
    const acceptedDataMock = {
      invitationStatus: 2,
      requesterId: "1",
      requesterName: "name",
    };

    const acceptedMock = {
      id: "1",
      userId: "11",
      type: 2,
      title: "title",
      content: "content",
      data: acceptedDataMock,
      isRead: false,
      readAt: "17.02.2026",
      createdAt: "16.02.2026",
      relatedEntityId: "123",
      relatedEntityType: "1",
      actionUrl: "url",
    };

    render(<NotificationItem notification={acceptedMock} />);

    expect(screen.getByTestId("notificationTitle")).toHaveTextContent(
      /accepted your request/,
    );
    expect(screen.getByTestId("notificationTitle")).toHaveTextContent(
      /Accepted invitation from/,
    );
  });

  test("renders notificationTitle paragraph when a user declined the request", () => {
    const declinedDataMock = {
      invitationStatus: 3,
      requesterId: "1",
      requesterName: "name",
    };

    const declinedMock = {
      id: "1",
      userId: "11",
      type: 3,
      title: "title",
      content: "content",
      data: declinedDataMock,
      isRead: false,
      readAt: "17.02.2026",
      createdAt: "16.02.2026",
      relatedEntityId: "123",
      relatedEntityType: "1",
      actionUrl: "url",
    };

    render(<NotificationItem notification={declinedMock} />);
    expect(screen.getByTestId("notificationTitle")).toHaveTextContent(
      /declined your request/,
    );
    expect(screen.getByTestId("notificationTitle")).toHaveTextContent(
      /Declined invitation from/,
    );
  });

  test('adds className "unread" when isRead status is set to false', () => {
    render(<NotificationItem notification={notificationMock} />);

    const item = screen.getByTestId("item");
    expect(item).toHaveClass(styles.unread);
  });

  test("marks notification as read when clicked", () => {
    render(<NotificationItem notification={notificationMock} />);

    const item = screen.getByTestId("item");
    fireEvent.click(item);

    expect(readSingleNotification).toHaveBeenCalledWith("1");
  });

  test("does not mark notification as read when already read", () => {
    render(<NotificationItem notification={notificationMock} />);
  });
});
