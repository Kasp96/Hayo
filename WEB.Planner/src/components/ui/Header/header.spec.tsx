import { render, screen } from "@testing-library/react";
import { Header } from "./Header";

describe("Header", () => {
  test('adds className "tagsStepFlow" if the scrollable props is provided', () => {
    const { container } = render(<Header scrollable />);
    expect(container.firstChild).toHaveClass("tagsStepFlow");
  });

  test('do not adds className "tagsStepFlow" if the scrollable props is not provided', () => {
    const { container } = render(<Header />);
    expect(container.firstChild).not.toHaveClass("tagsStepFlow");
  });

  test("properly renders heading element with the text inside", () => {
    render(<Header />);
    expect(screen.getByRole("heading")).toHaveTextContent("Hayo");
  });

  test("properly renders img with correct src and alt attributes", () => {
    render(<Header />);
    expect(screen.getByRole("img")).toHaveAttribute("alt", "app logo");
    expect(screen.getByRole("img")).toHaveAttribute("src", "test-file-stub");
  });
});
