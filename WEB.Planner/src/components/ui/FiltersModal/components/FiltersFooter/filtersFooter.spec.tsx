import { screen, render, fireEvent } from "@testing-library/react";
import { FiltersFooter } from "./FiltersFooter";

const mockReset = jest.fn();
jest.mock("@/store/filters/useFiltersStore", () => ({
  useFiltersStore: (selector: any) => selector({ reset: mockReset }),
}));

describe("Filters", () => {
  const setAreUserFiltersShown = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockReset.mockClear();
  });

  test("properly renders fotoer with its elements", () => {
    render(<FiltersFooter setAreUserFiltersShown={setAreUserFiltersShown} />);

    const buttons = screen.getAllByRole("button");
    expect(buttons[0]).toHaveTextContent("Reset");
    expect(buttons[1]).toHaveTextContent("Apply");
  });

  test("calls reset when the Reset button is clicked", () => {
    render(<FiltersFooter setAreUserFiltersShown={setAreUserFiltersShown} />);
    const button = screen.getByRole("button", { name: "Reset" });
    fireEvent.click(button);
    expect(mockReset).toHaveBeenCalledTimes(1);
  });

  test("calls onModalClose when the Apply button is clicked", () => {
    render(<FiltersFooter setAreUserFiltersShown={setAreUserFiltersShown} />);

    const button = screen.getByRole("button", { name: "Apply" });
    fireEvent.click(button);
    expect(setAreUserFiltersShown).toHaveBeenCalledWith(false);
  });
});
