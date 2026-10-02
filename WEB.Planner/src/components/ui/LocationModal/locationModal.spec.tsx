import { screen, render, fireEvent } from "@testing-library/react";
import { LocationModal } from "./LocationModal";
import { EditProfileState } from "@/types";
import styles from "./LocationModal.module.css";

const mockUseLocationLogicForEditProfile = jest.fn();

jest.mock(
  "../../main/MainEditProfile/ProfileAttributes/useLocationLogicForEditProfile",
  () => ({
    useLocationLogicForEditProfile: () => mockUseLocationLogicForEditProfile(),
  }),
);

describe("LocationModal", () => {
  const setInitialValues = jest.fn();

  const mockProfilePhotoSlot = {
    id: "123",
    url: "123_url",
  };
  const mockFile = new File(["testFile"], "test.png", { type: "image/png" });

  const initialValues: EditProfileState = {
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
    longitude: 51,
    mainPhotoId: "123",
    photos: [mockProfilePhotoSlot],
    newPhotos: [mockFile],
    maxDistance: 50,
    hideProfile: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();

    mockUseLocationLogicForEditProfile.mockReturnValue({
      inputValue: "",
      citiesList: [
        { fullName: "wroclaw", id: "1", coords: [51, 51] },
        { fullName: "poznan", id: "2", coords: [52, 52] },
        { fullName: "krakow", id: "3", coords: [53, 53] },
      ],
      isLoading: false,
      handleCitySelect: jest.fn(),
      handleUseGeolocation: jest.fn(),
      handleInputChange: jest.fn(),
    });
  });

  test("properly renders modal with shown cities list", () => {
    render(
      <LocationModal
        initialValues={initialValues}
        setInitialValues={setInitialValues}
      />,
    );

    expect(screen.getAllByRole("listitem")[0]).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")[1]).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")[2]).toBeInTheDocument();
  });

  test("properly renders modal with hidden list", () => {
    mockUseLocationLogicForEditProfile.mockReturnValue({
      inputValue: "",
      citiesList: [],
      isLoading: false,
      handleCitySelect: jest.fn(),
      handleUseGeolocation: jest.fn(),
      handleInputChange: jest.fn(),
    });

    render(
      <LocationModal
        initialValues={initialValues}
        setInitialValues={setInitialValues}
      />,
    );

    expect(screen.getByRole("list")).toHaveClass(styles.hidden);
  });

  test("properly renders modal with loading state", () => {
    mockUseLocationLogicForEditProfile.mockReturnValue({
      inputValue: "",
      citiesList: [],
      isLoading: true,
      handleCitySelect: jest.fn(),
      handleUseGeolocation: jest.fn(),
      handleInputChange: jest.fn(),
    });

    render(
      <LocationModal
        initialValues={initialValues}
        setInitialValues={setInitialValues}
      />,
    );

    expect(screen.getByTestId("loader")).toBeInTheDocument();
  });

  test("calls handleUseGeolocation when the button is clicked", () => {
    const handleUseGeolocationMock = jest.fn();

    mockUseLocationLogicForEditProfile.mockReturnValue({
      inputValue: "",
      citiesList: [],
      isLoading: true,
      handleCitySelect: jest.fn(),
      handleUseGeolocation: handleUseGeolocationMock,
      handleInputChange: jest.fn(),
    });

    render(
      <LocationModal
        initialValues={initialValues}
        setInitialValues={setInitialValues}
      />,
    );

    fireEvent.click(screen.getByRole("button"));
    expect(handleUseGeolocationMock).toHaveBeenCalled();
  });

  test("calls handleInputChange when the input value has changed", () => {
    const handleInputChangeMock = jest.fn();

    mockUseLocationLogicForEditProfile.mockReturnValue({
      inputValue: "",
      citiesList: [],
      isLoading: true,
      handleCitySelect: jest.fn(),
      handleUseGeolocation: jest.fn(),
      handleInputChange: handleInputChangeMock,
    });

    render(
      <LocationModal
        initialValues={initialValues}
        setInitialValues={setInitialValues}
      />,
    );

    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "testValue123" },
    });
    expect(handleInputChangeMock).toHaveBeenCalledWith("testValue123");
  });

  test("calls handleCitySelect when the item list has been clicked", () => {
    const handleCitySelectMock = jest.fn();

    mockUseLocationLogicForEditProfile.mockReturnValue({
      inputValue: "",
      citiesList: [
        { fullName: "wroclaw", id: "1", coords: [51, 51] },
        { fullName: "poznan", id: "2", coords: [52, 52] },
        { fullName: "krakow", id: "3", coords: [53, 53] },
      ],
      isLoading: false,
      handleCitySelect: handleCitySelectMock,
      handleUseGeolocation: jest.fn(),
      handleInputChange: jest.fn(),
    });

    render(
      <LocationModal
        initialValues={initialValues}
        setInitialValues={setInitialValues}
      />,
    );

    const items = screen.getAllByRole("listitem");

    fireEvent.click(items[0]);
    fireEvent.click(items[1]);
    fireEvent.click(items[2]);

    expect(handleCitySelectMock).toHaveBeenCalledTimes(3);
  });
});
