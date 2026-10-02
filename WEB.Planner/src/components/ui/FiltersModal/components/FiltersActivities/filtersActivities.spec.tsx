import { screen, render, fireEvent } from "@testing-library/react";
import { FiltersActivities } from "./FiltersActivities";
import { BaseTag } from "@/types";

const useFiltersStoreMock = jest.fn();

jest.mock("@/store/filters/useFiltersStore", () => ({
  useFiltersStore: (selector: (state: { tags: BaseTag[] }) => any) =>
    selector(useFiltersStoreMock()),
}));

describe("FiltersActivities", () => {
  const removeTag = jest.fn();
  const setIsTagModalShown = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    useFiltersStoreMock.mockReturnValue({
      tags: [
        {
          id: "1",
          name: "boxing",
          isLevelRequired: true,
        },
        {
          id: "2",
          name: "MMA",
          isLevelRequired: true,
        },
        {
          id: "3",
          name: "BJJ",
          isLevelRequired: true,
        },
      ],
    });
  });

  test("properly renders component with already picked tags", () => {
    render(
      <FiltersActivities
        removeTag={removeTag}
        setIsTagModalShown={setIsTagModalShown}
      />,
    );
    expect(screen.getByText("boxing")).toBeInTheDocument();
    expect(screen.getByText("MMA")).toBeInTheDocument();
    expect(screen.getByText("BJJ")).toBeInTheDocument();
  });

  test("properly renders component with no picked tags", () => {
    useFiltersStoreMock.mockReturnValue({
      tags: [],
    });

    render(
      <FiltersActivities
        removeTag={removeTag}
        setIsTagModalShown={setIsTagModalShown}
      />,
    );

    expect(screen.queryByText("boxing")).not.toBeInTheDocument();
    expect(screen.queryByText("MMA")).not.toBeInTheDocument();
    expect(screen.queryByText("BJJ")).not.toBeInTheDocument();
  });

  test("calls setIsTagModalShown when the add button is clicked", () => {
    render(
      <FiltersActivities
        removeTag={removeTag}
        setIsTagModalShown={setIsTagModalShown}
      />,
    );

    fireEvent.click(screen.getByText("+ Add tag"));
    expect(setIsTagModalShown).toHaveBeenCalledWith(true);
  });

  test("calls removeTag when the X button is clicked", () => {
    render(
      <FiltersActivities
        removeTag={removeTag}
        setIsTagModalShown={setIsTagModalShown}
      />,
    );

    const buttons = screen.getAllByText("✕");
    fireEvent.click(buttons[1]);
    expect(removeTag).toHaveBeenCalledWith("2");
    expect(removeTag).toHaveBeenCalledTimes(1)
  });
});
