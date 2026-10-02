import { useNotificationsStore } from "./useNotificationsStore";

describe("useNotificationsStore", () => {
  afterEach(() => {
    useNotificationsStore.setState({
      newNotifications: [],
    });
  });

  test('check if default value for "newNotifications" is an empty array', () => {
    const { newNotifications } = useNotificationsStore.getState();

    expect(newNotifications).toEqual([]);
  });

  test("prependNotification adds notification at the beginning", () => {
    useNotificationsStore.getState().prependNotification({
      id: "123",
      userId: "123",
      type: 0,
      title: "example",
      content: "content",
      data: "data",
      isRead: true,
      readAt: "test",
      createdAt: "2026-12-12",
      relatedEntityId: "123",
      relatedEntityType: "test",
      actionUrl: "url",
    });

    const { newNotifications } = useNotificationsStore.getState();

    expect(newNotifications).toHaveLength(1);
    expect(newNotifications[0].id).toBe("123");
  });

  test("new notification is displayed first", () => {
    useNotificationsStore.setState({
      newNotifications: [
        {
          id: "1",
          userId: "1",
          type: 0,
          title: "example1",
          content: "content1",
          data: "data1",
          isRead: true,
          readAt: "test1",
          createdAt: "2026-12-12",
          relatedEntityId: "1",
          relatedEntityType: "test1",
          actionUrl: "url1",
        },
      ],
    });

    useNotificationsStore.getState().prependNotification({
      id: "123",
      userId: "123",
      type: 0,
      title: "example",
      content: "content",
      data: "data",
      isRead: true,
      readAt: "test",
      createdAt: "2026-12-12",
      relatedEntityId: "123",
      relatedEntityType: "test",
      actionUrl: "url",
    });

    const { newNotifications } = useNotificationsStore.getState();

    expect(newNotifications[0].id).toBe("123");
    expect(newNotifications[1].id).toBe("1");
  });

  test("clearNotifications removes all notifications", () => {
    useNotificationsStore.setState({
      newNotifications: [
        {
          id: "1",
          userId: "1",
          type: 0,
          title: "example1",
          content: "content1",
          data: "data1",
          isRead: true,
          readAt: "test1",
          createdAt: "2026-12-12",
          relatedEntityId: "1",
          relatedEntityType: "test1",
          actionUrl: "url1",
        },
      ],
    });

    useNotificationsStore.getState().clearNotifications();

    const { newNotifications } = useNotificationsStore.getState();

    expect(newNotifications).toEqual([]);
  });
});
