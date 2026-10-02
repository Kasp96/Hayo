import { useProfileStore } from "./useProfileStore";

describe("useProfileStore", () => {
  afterEach(() => {
    useProfileStore.setState({
      birthDate: "",
      firstName: "",
      file: [null],
      gender: null,
      cityName: "",
      cityId: "",
      latitude: null,
      longitude: null,
    });
  });

  test("check if the default value for birthDate is empty", () => {
    const { birthDate } = useProfileStore.getState();

    expect(birthDate).toBe("");
  });

  test("set new value for firstName", () => {
    useProfileStore.getState().setField("firstName", "baldurian");
    const { firstName } = useProfileStore.getState();

    expect(firstName).toBe("baldurian");
  });

  test("set new values for gender, latitude and longitude", () => {
    useProfileStore.getState().setFields({
      gender: 0,
      latitude: 51,
      longitude: 52,
    });
    const { gender, latitude, longitude } = useProfileStore.getState();

    expect(gender).toBe(0);
    expect(latitude).toBe(51);
    expect(longitude).toBe(52);
  });

  test('set new file on "file" field', () => {
    const newFile = new File(["test"], "test");
    useProfileStore.getState().setFile(0, newFile);
    const { file } = useProfileStore.getState();

    expect(file).toEqual([newFile]);
  });
});
