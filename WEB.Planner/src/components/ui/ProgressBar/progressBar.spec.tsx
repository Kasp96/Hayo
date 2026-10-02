import { render, screen } from "@testing-library/react";
import { ProgressBar } from "./ProgressBar";

describe("ProgressBar", () => {
  test('renders ProgressBar with segment divs if "total" props is given', () => {
    render(<ProgressBar current={1} total={7} />);

    expect(screen.getAllByTestId("segment")).toHaveLength(6);
  });

  test('all segments before current have className "done"', () => {
    const { container } = render(<ProgressBar current={3} total={6} />);
    const segments = container.querySelectorAll('[data-testid="segment"]');

    expect(segments[0]).toHaveClass("done");
    expect(segments[1]).toHaveClass("done");
    expect(segments[2]).toHaveClass("done");
  });

  test('adds className "active" if the current value is the same as index', () => {
    const { container } = render(<ProgressBar current={1} total={5} />);
    const segments = container.querySelectorAll('[data-testid="segment"]');
    expect(segments[1]).toHaveClass("active");
  });

  test('adds className "idle" if the current value is smaller than the index', () => {
    const { container } = render(<ProgressBar current={3} total={6} />);

    const segments = container.querySelectorAll('[data-testid="segment"]');

    expect(segments[4]).toHaveClass("idle");
  });

  test("renders no segments if the total value is equal 1", () => {
    render(<ProgressBar current={0} total={1} />);

    expect(screen.queryAllByTestId("segment")).toHaveLength(0);
  });

  test('none of the segments have "done" className if the current value is equal 0', () => {
    const { container } = render(<ProgressBar current={0} total={4} />);
    const segments = container.querySelectorAll('[data-testid="segment"]');

    expect(segments[0]).not.toHaveClass("done");
    expect(segments[1]).not.toHaveClass("done");
    expect(segments[2]).not.toHaveClass("done");
  });
});
