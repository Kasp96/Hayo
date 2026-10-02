import { screen, render, fireEvent } from "@testing-library/react";
import { FiltersHeader } from "./FiltersHeader";

describe("FiltersHeader", () => {
  const setAreUserFiltersShown = jest.fn();

  test("properly renders component with its elements", () => {
    render(<FiltersHeader setAreUserFiltersShown={setAreUserFiltersShown} />);

    expect(screen.getByRole("heading")).toHaveTextContent(/Filters/);
    expect(screen.getByRole("button")).toHaveTextContent(/✕/);
  });

  test("calls onModalClose when the button is clicked", () => {
    render(<FiltersHeader setAreUserFiltersShown={setAreUserFiltersShown} />);

    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(setAreUserFiltersShown).toHaveBeenCalledWith(false);
  });
});
