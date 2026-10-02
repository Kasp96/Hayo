import { screen, render, fireEvent } from "@testing-library/react";
import { FiltersModal } from "./FiltersModal";

describe("FiltersModal", () => {
  const setAreUserFiltersShown = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('properly render component with props "onModalClose"', () => {
    render(<FiltersModal setAreUserFiltersShown={setAreUserFiltersShown} />);

    expect(screen.getByText("✕")).toBeInTheDocument();
    expect(screen.getByText("Reset")).toBeInTheDocument();
    expect(screen.getByText("Apply")).toBeInTheDocument();
  });

  test("triggers onModalClose when the click was outside the modal", () => {
    render(<FiltersModal setAreUserFiltersShown={setAreUserFiltersShown} />);

    fireEvent.click(document.body);
    expect(setAreUserFiltersShown).toHaveBeenCalledWith(false);
  });

  test("does not triggers onModalClose when the click was inside the modal", () => {
    const { container } = render(<FiltersModal setAreUserFiltersShown={setAreUserFiltersShown} />);
    const modalDiv = container.querySelector(".modal");
    expect(modalDiv).not.toBeNull();
    fireEvent.click(modalDiv!);

    expect(setAreUserFiltersShown).not.toHaveBeenCalled();
  });
});
