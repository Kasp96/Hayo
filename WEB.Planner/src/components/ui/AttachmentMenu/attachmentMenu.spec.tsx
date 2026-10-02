import { render, fireEvent } from "@testing-library/react";
import { AttachmentMenu } from "./AttachmentMenu";

describe("AttachmentMenu", () => {
  const onImageSelected = jest.fn();
  const onClose = jest.fn();
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("properly renders span elements inside the component", () => {
    const { container } = render(
      <AttachmentMenu onImageSelected={onImageSelected} onClose={onClose} />,
    );

    const spans = container.querySelectorAll("span");
    expect(spans[0]).toHaveTextContent("Send Image");
    expect(spans[1]).toHaveTextContent("Send Video");
  });

  test("triggers handleChange callback when the input value has changed", () => {
    const file = new File(["testFile"], "test.png", { type: "image/png" });

    const { container } = render(
      <AttachmentMenu onImageSelected={onImageSelected} onClose={onClose} />,
    );
    const input = container.querySelector('input[type="file"]');

    expect(input).not.toBeNull();
    fireEvent.change(input!, { target: { files: [file] } });
    expect(onImageSelected).toHaveBeenCalledWith(file);
    expect(onClose).toHaveBeenCalled();
  });

  test("does not call onImageSelected and onClose when no file is provided", () => {
    const { container } = render(
      <AttachmentMenu onImageSelected={onImageSelected} onClose={onClose} />,
    );

    const input = container.querySelector('input[type="file"]');
    expect(input).not.toBeNull();
    fireEvent.change(input!, { target: { files: null } });
    expect(onImageSelected).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });
});
