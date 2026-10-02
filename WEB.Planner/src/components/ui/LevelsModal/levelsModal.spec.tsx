import { screen, render, fireEvent } from "@testing-library/react";
import { LevelsModal } from "./LevelsModal";
import { LEVELS } from "@/constants/levels";

describe("LevelsModal", () => {
  const selectedTagMock = {
    id: "1",
    name: "boxing",
    isLevelRequired: true,
  };

  const handleSelectLevel = jest.fn();
  const setIsModalShown = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("properly renders modal with its elements", () => {
    render(
      <LevelsModal
        selectedTag={selectedTagMock}
        handleSelectLevel={handleSelectLevel}
        setIsModalShown={setIsModalShown}
      />,
    );

    expect(screen.getByText("Choose your level")).toBeInTheDocument();
    expect(screen.getByText("Intermediate")).toBeInTheDocument();
    expect(screen.getByText("Cancel")).toBeInTheDocument();
  });

  test("properly renders paragraph with selectedTag name", () => {
    render(
      <LevelsModal
        selectedTag={selectedTagMock}
        handleSelectLevel={handleSelectLevel}
        setIsModalShown={setIsModalShown}
      />,
    );

    expect(screen.getByText("boxing")).toBeInTheDocument();
  });

  test("calls handleSelectLevel when proper level button is clicked", () => {
    render(
      <LevelsModal
        selectedTag={selectedTagMock}
        handleSelectLevel={handleSelectLevel}
        setIsModalShown={setIsModalShown}
      />,
    );

    const buttons = screen.getAllByText(/beginner|intermediate|advanced/i);
    fireEvent.click(buttons[0]);
    fireEvent.click(buttons[1]);
    fireEvent.click(buttons[2]);

    expect(handleSelectLevel).toHaveBeenCalledTimes(3);
    
    expect(handleSelectLevel).toHaveBeenNthCalledWith(2, LEVELS[1]);
    expect(handleSelectLevel).toHaveBeenNthCalledWith(3, LEVELS[2]);
  });

  test("calls setIsModalShown when the cancel button is clicked", () => {
    render(
      <LevelsModal
        selectedTag={selectedTagMock}
        handleSelectLevel={handleSelectLevel}
        setIsModalShown={setIsModalShown}
      />,
    );

    fireEvent.click(screen.getByText("Cancel"));
    expect(setIsModalShown).toHaveBeenCalledTimes(1);
  });
});
