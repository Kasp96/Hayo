import { screen, render, fireEvent } from "@testing-library/react";
import { ImageLightbox } from "./ImageLightbox";

describe("ImageLightbox", () => {
  const src = "source";
  const onClose = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("properly renders ImageLightbox component", () => {
    render(<ImageLightbox src={src} onClose={onClose} />);

    expect(screen.getByLabelText("Close image preview")).toBeInTheDocument();
  });

  test("does not render image if the src props is not provided", () => {
    render(<ImageLightbox src={null} onClose={onClose} />);

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  test("triggers onClose when the Escape key is pressed", () => {
    render(<ImageLightbox src={src} onClose={onClose} />);

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalled();
  });

  test("triggers onClose when the click is outside the image", () => {
    render(<ImageLightbox src={src} onClose={onClose} />);

    fireEvent.click(screen.getByRole("button").parentElement!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test("does not trigger onClose when the click is inside the imageWrapper", () => {
    render(<ImageLightbox src={src} onClose={onClose} />);

    fireEvent.click(screen.getByRole("img").parentElement!);
    expect(onClose).not.toHaveBeenCalled();
  });
});
