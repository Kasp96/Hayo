import { screen, render, fireEvent } from "@testing-library/react";
import { DropdownMenu } from "./DropdownMenu";
import { EditProfileState } from "@/types";

describe("DropdownMenu", () => {
  const setInitialValues = jest.fn();
  const mockProfilePhotoSlot = {
    id: "123",
    url: "123_url",
  };
  const mockFile = new File(["testFile"], "test.png", { type: "image/png" });

  const mockInitialValues: EditProfileState = {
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

  const mockDropdowns = {
    2: {
      field: "handedness" as keyof EditProfileState,
      placeholder: "Handedness",
      options: [
        { value: 0, label: "Left-handed" },
        { value: 1, label: "Right-handed" },
      ],
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("properly renders component with opened select", () => {
    render(
      <DropdownMenu
        initialValues={mockInitialValues}
        setInitialValues={setInitialValues}
        activeAttributeIndex={2}
        DROPDOWNS={mockDropdowns}
      />,
    );
    fireEvent.click(screen.getByTestId("selectTrigger"));
    expect(screen.getByText("▲")).toBeInTheDocument();
    expect(screen.getByRole("list")).toBeInTheDocument();
  });

  test("properly changes a value in initialValues", () => {
    render(
      <DropdownMenu
        initialValues={mockInitialValues}
        setInitialValues={setInitialValues}
        activeAttributeIndex={2}
        DROPDOWNS={mockDropdowns}
      />,
    );

    fireEvent.click(screen.getByTestId("selectTrigger"));
    fireEvent.click(screen.getByText("Left-handed"));

    const updaterFn = setInitialValues.mock.calls[0][0];
    const result = updaterFn(mockInitialValues);
    expect(result).toEqual(expect.objectContaining({ handedness: 0 }));
  });
});
