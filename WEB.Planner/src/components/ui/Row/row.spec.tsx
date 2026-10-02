import { screen, render, fireEvent } from "@testing-library/react";
import { Row } from "./Row";
import { faIcons } from "@fortawesome/free-solid-svg-icons";

describe("Row", () => {
  test("properly renders a icon inside the paragraph if the icon props is provided", () => {
    const { container } = render(<Row label="test" icon={faIcons} />);
    const paragraphs = container.querySelectorAll("p");
    const icon = paragraphs[0].querySelector("svg");
    expect(icon).not.toBeNull();
  });

  test("does not render icon when icon props is not provided", () => {
    const { container } = render(<Row label="test123" />);
    const paragraphs = container.querySelectorAll("p");
    expect(paragraphs[0].querySelector("svg")).toBeNull();
  });

  test("properly renders label inside the paragraph if the label props is provided", () => {
    const { container } = render(<Row label="test123" />);
    const paragraphs = container.querySelectorAll("p");
    expect(paragraphs[0]).toHaveTextContent("test123");
  });

  test('adds extra className "footerBtn" if the footerBtn props is provided', () => {
    render(<Row label="test123" footerBtn />);
    expect(screen.getByRole("button")).toHaveClass("footerBtn");
  });

  test('adds extra className "deleteAcc" if the deleteAcc props is provided', () => {
    render(<Row label="test123" deleteAcc />);
    expect(screen.getByRole("button")).toHaveClass("deleteAcc");
  });

  test("triggers onClick callback when the button is clicked", () => {
    const onClickCallback = jest.fn();

    render(<Row onClick={onClickCallback} label="test123" />);

    fireEvent.click(screen.getByRole("button"));
    expect(onClickCallback).toHaveBeenCalled();
  });

  test('properly renders value inside the second paragraph if the "value" props is provided', () => {
    const { container } = render(<Row label="test123" value="testValue" />);
    const paragraphs = container.querySelectorAll("p");

    expect(paragraphs[1]).toHaveTextContent("testValue");
  });

  test("applies custom class when className props is provided", () => {
    render(<Row label="test123" className="custom-class" />);

    expect(screen.getByRole("button")).toHaveClass("custom-class");
  });
});
