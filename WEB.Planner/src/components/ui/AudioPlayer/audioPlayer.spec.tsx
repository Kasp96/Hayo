import { screen, render, fireEvent } from "@testing-library/react";
import { AudioPlayer } from "./AudioPlayer";
import { Attachment, Items, ReadBy } from "@/types";

describe("AudioPlayer", () => {
  const onPlay = jest.fn();
  const onStop = jest.fn();

  const mockAttachment: Attachment = {
    fileGuid: "123",
    fileName: "123",
    fileSize: 1024,
    contentType: "file",
    durationMs: 1024,
    preSignedUrl: "url_123",
  };
  const mockReadby: ReadBy = {
    userId: "123",
    readAt: "12-12-2025",
  };
  const mockMsg: Items = {
    id: "1",
    conversationId: "123",
    senderId: "123",
    clientMessageId: "123",
    type: 0,
    content: "content",
    attachment: mockAttachment,
    sentAt: "12-12-2025",
    readBy: [mockReadby],
  };

  beforeAll(() => {
    window.HTMLMediaElement.prototype.play = jest
      .fn()
      .mockResolvedValue(undefined);
    window.HTMLMediaElement.prototype.pause = jest.fn();
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("properly renders component with its elements", () => {
    render(
      <AudioPlayer msg={mockMsg} isActive onPlay={onPlay} onStop={onStop} />,
    );

    expect(screen.getByRole("button")).toHaveClass("playBtn");
  });

  test("triggers onClick callback when the button is clicked and wasn't clicked before", () => {
    render(
      <AudioPlayer msg={mockMsg} isActive onPlay={onPlay} onStop={onStop} />,
    );

    fireEvent.click(screen.getByRole("button"));

    expect(onPlay).toHaveBeenCalled();
  });

  test("triggers onClick callback when the button is clicked and was clicked before", () => {
    render(
      <AudioPlayer msg={mockMsg} isActive onPlay={onPlay} onStop={onStop} />,
    );

    fireEvent.click(screen.getByRole("button"));
    fireEvent.click(screen.getByRole("button"));

    expect(onPlay).toHaveBeenCalledTimes(1);
    expect(onStop).toHaveBeenCalled();
  });
});
