import { screen, render, fireEvent } from "@testing-library/react";
import { FiltersGender } from "./FiltersGender";
import styles from "./FiltersGender.module.css";

const useFiltesStoreMock = jest.fn();

jest.mock("@/store/filters/useFiltersStore", () => ({
  useFiltersStore: (selector: (state: { genders: number[] }) => any): any =>
    selector(useFiltesStoreMock()),
}));

describe("FiltersGender", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    useFiltesStoreMock.mockReturnValue({
      genders: [],
    });
  });

  const toggleGender = jest.fn();

  test("properly renders component with its elements", () => {
    render(<FiltersGender toggleGender={toggleGender} />);

    expect(screen.getByText("Gender")).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(3);
  });

  test("calls toggleGender when the gender button is clicked", () => {
    render(<FiltersGender toggleGender={toggleGender} />);

    const button = screen.getByRole("button", { name: "Man" });
    fireEvent.click(button);
    expect(toggleGender).toHaveBeenCalledWith(0);
  });

  test("applies active class when gender is selected", () => {
    useFiltesStoreMock.mockReturnValue({
      genders: [1],
    });

    render(<FiltersGender toggleGender={toggleGender} />);

    const button = screen.getByRole("button", { name: "Woman" });
    expect(button).toHaveClass(styles.genderBtnActive);
  });
});
