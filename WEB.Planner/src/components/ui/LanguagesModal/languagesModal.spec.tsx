import { screen, render, fireEvent } from "@testing-library/react";
import { LanguagesModal } from "./LanguagesModal";
import { EditProfileState } from "@/types";

const mockUseLanguagesLogic = jest.fn();

jest.mock("./useLanguagesLogic", () => ({
  useLanguagesLogic: () => mockUseLanguagesLogic(),
}));

describe("LanguagesModal", () => {
  const setInitialValues = jest.fn();

  const mockProfilePhotoSlot = {
    id: "123",
    url: "123_url",
  };
  const mockFile = new File(["testFile"], "test.png", { type: "image/png" });

  const mockData: EditProfileState = {
    bio: "test",
    birthDate: "12-12-2022",
    gender: 0,
    trainingFrequency: 2,
    handedness: 1,
    height: 178,
    phoneNumber: "662432423",
    latitude: 51,
    photoIdsToDelete: ["123", "456"],
    languageCodes: ["en", "de"],
    longitude: 52,
    mainPhotoId: "123",
    photos: [mockProfilePhotoSlot],
    newPhotos: [mockFile],
    maxDistance: 50,
    hideProfile: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();

    mockUseLanguagesLogic.mockReturnValue({
      languages: [],
      inputValue: "",
      setInputValue: jest.fn(),
      filteredSearch: [],
    });
  });

  test("properly renders modal with already picked languages", () => {
    render(
      <LanguagesModal
        initialValues={mockData}
        setInitialValues={setInitialValues}
      />,
    );
    const buttons = screen.getAllByRole("button");
    expect(buttons[0]).toBeInTheDocument();
    expect(buttons[1]).toBeInTheDocument();
  });

  test("properly renders modal with no languages picked", () => {
    const mockNoLanguages: EditProfileState = {
      bio: "test",
      birthDate: "12-12-2022",
      gender: 0,
      trainingFrequency: 2,
      handedness: 1,
      height: 178,
      phoneNumber: "662432423",
      latitude: 51,
      photoIdsToDelete: ["123", "456"],
      languageCodes: [],
      longitude: 52,
      mainPhotoId: "123",
      photos: [mockProfilePhotoSlot],
      newPhotos: [mockFile],
      maxDistance: 50,
      hideProfile: false,
    };

    render(
      <LanguagesModal
        initialValues={mockNoLanguages}
        setInitialValues={setInitialValues}
      />,
    );

    expect(screen.getByText("No languages added")).toBeInTheDocument();
  });

  test("removes selected language when the button is clicked", () => {
    render(
      <LanguagesModal
        initialValues={mockData}
        setInitialValues={setInitialValues}
      />,
    );

    const buttons = screen.getAllByRole("button");
    fireEvent.click(buttons[0]);

    const updaterFn = setInitialValues.mock.calls[0][0];
    const result = updaterFn(mockData);
    expect(result).toEqual(expect.objectContaining({ languageCodes: ["de"] }));
  });

  test("properly picks a language from the search list", () => {
    mockUseLanguagesLogic.mockReturnValue({
      languages: [{ code: "pl", name: "Polish" }],
      inputValue: "",
      setInputValue: jest.fn(),
      filteredSearch: [{ code: "pl", name: "Polish" }],
    });

    render(
      <LanguagesModal
        initialValues={mockData}
        setInitialValues={setInitialValues}
      />,
    );

    const item = screen.getByRole("listitem");
    fireEvent.click(item);

    const updaterFn = setInitialValues.mock.calls[0][0];
    const result = updaterFn(mockData);
    expect(result).toEqual(
      expect.objectContaining({
        languageCodes: ["en", "de", "pl"],
      }),
    );
  });

  test("properly renders no result text when the search list is empty", () => {
    render(
      <LanguagesModal
        initialValues={mockData}
        setInitialValues={setInitialValues}
      />,
    );

    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
    expect(screen.getByText("No Results")).toBeInTheDocument();
  });
  test("calls setInputValue when a button or li has been clicked", () => {
    const setInputValueMock = jest.fn();

    mockUseLanguagesLogic.mockReturnValue({
      languages: [{ code: "pl", name: "Polish" }],
      inputValue: "",
      setInputValue: setInputValueMock,
      filteredSearch: [{ code: "pl", name: "Polish" }],
    });

    render(
      <LanguagesModal
        initialValues={mockData}
        setInitialValues={setInitialValues}
      />,
    );

    const buttons = screen.getAllByRole("button");
    const itemList = screen.getAllByRole("listitem");
    fireEvent.click(buttons[0]);
    fireEvent.click(itemList[0]);

    expect(setInputValueMock).toHaveBeenCalledTimes(2);
    expect(setInputValueMock.mock.calls[0][0]).toBe("");
    expect(setInputValueMock.mock.calls[1][0]).toBe("");
  });

  test("removes selected language when the checkbox is clicked", () => {
    mockUseLanguagesLogic.mockReturnValue({
      languages: [{ code: "pl", name: "Polish" }],
      inputValue: "",
      setInputValue: jest.fn(),
      filteredSearch: [{ code: "en", name: "English" }],
    });

    render(
      <LanguagesModal
        initialValues={mockData}
        setInitialValues={setInitialValues}
      />,
    );

    const checkboxes = screen.getAllByRole("checkbox");
    fireEvent.click(checkboxes[0]);

    const updaterFn = setInitialValues.mock.calls[0][0];
    const result = updaterFn(mockData);
    expect(result).toEqual(
      expect.objectContaining({
        languageCodes: ["de"],
      }),
    );
  });

  test("click on checkbox does not trigger double toggle", () => {
    mockUseLanguagesLogic.mockReturnValue({
      languages: [{ code: "pl", name: "Polish" }],
      inputValue: "",
      setInputValue: jest.fn(),
      filteredSearch: [{ code: "en", name: "English" }],
    });

    render(
      <LanguagesModal
        initialValues={mockData}
        setInitialValues={setInitialValues}
      />,
    );

    const checkboxes = screen.getAllByRole("checkbox");
    fireEvent.click(checkboxes[0]);
    expect(setInitialValues).toHaveBeenCalledTimes(1);
  });

  test('adds className "checked" if the language has "picked" status', () => {
    mockUseLanguagesLogic.mockReturnValue({
      languages: [{ code: "pl", name: "Polish" }],
      inputValue: "",
      setInputValue: jest.fn(),
      filteredSearch: [{ code: "en", name: "English" }],
    });

    render(
      <LanguagesModal
        initialValues={mockData}
        setInitialValues={setInitialValues}
      />,
    );

    const listItems = screen.getAllByRole("listitem");
    expect(listItems[0]).toHaveClass(/checked/);
  });
});
