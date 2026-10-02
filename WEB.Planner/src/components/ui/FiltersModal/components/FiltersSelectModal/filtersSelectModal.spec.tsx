import { screen, render, fireEvent } from "@testing-library/react";
import { FiltersSelectModal } from "./FiltersSelectModal";
import { useFiltersStore } from "@/store/filters/useFiltersStore";

jest.mock("@/components/ui/SelectModal/SelectModal", () => ({
  SelectModal: ({ onSelect }: any) => (
    <div data-testid="mocked-select-modal">
      <button onClick={() => onSelect({ id: "1", name: "MMA" })}>
        Select MMA
      </button>
    </div>
  ),
}));

jest.mock("@/store/filters/useFiltersStore", () => ({
  useFiltersStore: {
    getState: jest.fn(),
  },
}));

describe("FiltersSelectModal", () => {
  const isTagModalShown = true;
  const setIsTagModalShown = jest.fn();
  const setField = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    (useFiltersStore.getState as jest.Mock).mockReturnValue({
      tags: [],
    });
  });

  test("properly renders FiltersSelectModal with its components", () => {
    render(
      <FiltersSelectModal
        isTagModalShown={isTagModalShown}
        setIsTagModalShown={setIsTagModalShown}
        setField={setField}
      />,
    );

    expect(screen.getByTestId("tagModalOverlay")).toBeInTheDocument();
    expect(screen.getByTestId("mocked-select-modal")).toBeInTheDocument();
  });

  test("calls setIsTagModalShown when the tagModalOverlay is clicked", () => {
    render(
      <FiltersSelectModal
        isTagModalShown={isTagModalShown}
        setIsTagModalShown={setIsTagModalShown}
        setField={setField}
      />,
    );

    const overlay = screen.getByTestId("tagModalOverlay");
    fireEvent.click(overlay);
    expect(setIsTagModalShown).toHaveBeenCalledWith(false);
  });

  test("does not display FiltersSelectModal when isTagModalShown is set to false", () => {
    const isTagModalShown = false;

    render(
      <FiltersSelectModal
        isTagModalShown={isTagModalShown}
        setIsTagModalShown={setIsTagModalShown}
        setField={setField}
      />,
    );

    expect(screen.queryByTestId("tagModalOverlay")).not.toBeInTheDocument();
  });

  test("calls setField when tag is selected", () => {
    render(
      <FiltersSelectModal
        isTagModalShown={isTagModalShown}
        setIsTagModalShown={setIsTagModalShown}
        setField={setField}
      />,
    );

    fireEvent.click(screen.getByText("Select MMA"));
    expect(setField).toHaveBeenCalled();
    expect(setIsTagModalShown).toHaveBeenCalledWith(false);
  });

  test("adds new tag when it does not exist", () => {
    render(
      <FiltersSelectModal
        isTagModalShown={isTagModalShown}
        setIsTagModalShown={setIsTagModalShown}
        setField={setField}
      />,
    );

    fireEvent.click(screen.getByText("Select MMA"));
    expect(setField).toHaveBeenCalledWith("tags", [{ id: "1", name: "MMA" }]);
  });

  test("does not add tag if it already exists", () => {
    const existingTags = [{ id: "1", name: "MMA" }];

    (useFiltersStore.getState as jest.Mock).mockReturnValue({
      tags: existingTags,
    });

    render(
      <FiltersSelectModal
        isTagModalShown={isTagModalShown}
        setIsTagModalShown={setIsTagModalShown}
        setField={setField}
      />,
    );

    fireEvent.click(screen.getByText("Select MMA"));

    expect(setField).toHaveBeenCalledWith("tags", existingTags);
  });
});
