import { useTrophiesPhotosStore } from "./useTrophiesPhotosStore";

describe("useTrophiesPhotosStore", () => {
  afterEach(() => {
    useTrophiesPhotosStore.setState({ files: [null, null, null] });
  });

  test("default value for files field is an array with nulls", () => {
    const { files } = useTrophiesPhotosStore.getState();

    expect(files).toEqual([null, null, null]);
  });

  test("setFile sets value of picked index in array", () => {
    const newFile = new File(["test"], "test");
    useTrophiesPhotosStore.getState().setFile(1, newFile);

    const { files } = useTrophiesPhotosStore.getState();

    expect(files).toEqual([null, newFile, null]);
  });

  test("clearFiles resets files value to default value", () => {
    const newFile = new File(["test"], "test");
    useTrophiesPhotosStore.getState().setFile(1, newFile);

    useTrophiesPhotosStore.getState().clearFiles();
    const { files } = useTrophiesPhotosStore.getState();

    expect(files).toEqual([null, null, null]);
  });
});
