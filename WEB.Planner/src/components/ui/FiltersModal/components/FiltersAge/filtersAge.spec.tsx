import { screen, render, fireEvent } from "@testing-library/react";
import { FiltersAge } from "./FiltersAge";
import type { FiltersStore } from "@/store/filters/useFiltersStore";

const useFiltersStoreMock = jest.fn();

jest.mock("@/store/filters/useFiltersStore", () => ({
  useFiltersStore: (selector: (state: FiltersStore) => any): any =>
    selector(useFiltersStoreMock()),
}));

describe("FiltersAge", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    useFiltersStoreMock.mockReturnValue({
      minAge: 18,
      maxAge: 99,
      setField: jest.fn(),
    });
  });

  test("properly renders section default values on inputs", () => {
    render(<FiltersAge />);

    const inputs = screen.getAllByRole("slider");
    expect(inputs[0]).toHaveValue("18");
    expect(inputs[1]).toHaveValue("99");
  });

  test("properly renders section with defined sliderValue", () => {
    render(<FiltersAge />);
    expect(screen.getByText(/18.*99 y/)).toBeInTheDocument();
  });

  test("rangeFill div has proper styles", () => {
    render(<FiltersAge />);

    const rangeFill = screen.getByTestId("rangeFill");
    expect(rangeFill.style.left).toContain("%");
    expect(rangeFill.style.right).toContain("%");
  });

  test("calls setField when the minAge has changed", () => {
    const setField = jest.fn();
    useFiltersStoreMock.mockReturnValue({
      minAge: 18,
      maxAge: 99,
      setField: setField,
    });

    render(<FiltersAge />);

    const inputs = screen.getAllByRole("slider");
    fireEvent.change(inputs[0], { target: { value: 20 } });
    expect(setField).toHaveBeenCalledWith("minAge", 20);
    expect(setField).toHaveBeenCalledTimes(1);
  });

  test("calls setField when the maxAge has changed", () => {
    const setField = jest.fn();
    useFiltersStoreMock.mockReturnValue({
      minAge: 18,
      maxAge: 99,
      setField: setField,
    });

    render(<FiltersAge />);

    const inputs = screen.getAllByRole("slider");
    fireEvent.change(inputs[1], { target: { value: 80 } });
    expect(setField).toHaveBeenCalledWith("maxAge", 80);
    expect(setField).toHaveBeenCalledTimes(1);
  });

  test("limits minAge to be less than maxAge", () => {
    const setField = jest.fn();
    useFiltersStoreMock.mockReturnValue({
      minAge: 18,
      maxAge: 99,
      setField: setField,
    });

    render(<FiltersAge />);

    const inputs = screen.getAllByRole("slider");
    fireEvent.change(inputs[0], { target: { value: 100 } });
    expect(setField).toHaveBeenCalledWith("minAge", 98);
  });

  test("limits maxAge to be greater than minAge", () => {
    const setField = jest.fn();
    useFiltersStoreMock.mockReturnValue({
      minAge: 18,
      maxAge: 99,
      setField: setField,
    });
    render(<FiltersAge />);

    const inputs = screen.getAllByRole("slider");
    fireEvent.change(inputs[1], { target: { value: 16 } });
    expect(setField).toHaveBeenCalledWith("maxAge", 19);
  });
});
