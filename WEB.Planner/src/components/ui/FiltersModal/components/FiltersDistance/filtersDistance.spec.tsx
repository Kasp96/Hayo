import { screen, render, fireEvent } from "@testing-library/react";
import { FiltersDistance } from "./FiltersDistance";
import { FiltersStore } from "@/store/filters/useFiltersStore";

const useFiltersStoreMock = jest.fn();

jest.mock("@/store/filters/useFiltersStore", () => ({
  useFiltersStore: (selector: (state: FiltersStore) => any): any =>
    selector(useFiltersStoreMock()),
}));

describe("FiltersDistance", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    useFiltersStoreMock.mockReturnValue({
      distance: 45,
      setField: jest.fn(),
    });
  });

  test("properly renders component with its elements", () => {
    render(<FiltersDistance />);

    expect(screen.getByText("45 km")).toBeInTheDocument();
    expect(screen.getByText("Distance")).toBeInTheDocument();
    expect(screen.getByRole("slider")).toBeInTheDocument();
  });

  test("calls setField when the input value has changed", () => {
    const setField = jest.fn();
    useFiltersStoreMock.mockReturnValue({
      distance: 45,
      setField: setField,
    });
    render(<FiltersDistance />);

    fireEvent.change(screen.getByRole("slider"), { target: { value: 38 } });
    expect(setField).toHaveBeenCalledWith("distance", 38);
  });

  test("input slider has proper styles", () => {
    render(<FiltersDistance />);

    const slider = screen.getByRole("slider");
    expect(slider.style.background).toContain("linear-gradient");
    expect(slider.style.background).toContain("%");
  });
});
