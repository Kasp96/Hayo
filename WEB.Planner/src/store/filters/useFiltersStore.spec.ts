import { useFiltersStore } from "./useFiltersStore";

describe("useFiltersStore", () => {
  afterEach(() => {
    useFiltersStore.setState({
      minAge: 15,
      maxAge: 100,
      distance: 50,
      genders: [],
      tags: [],
    });
  });

  test("maxAge field preserves correct initial value", () => {
    const { maxAge } = useFiltersStore.getState();

    expect(maxAge).toBe(100);
  });
  test("minAge field preserves correct initial value", () => {
    const { minAge } = useFiltersStore.getState();

    expect(minAge).toBe(15);
  });

  test('set new value on "minAge"', () => {
    useFiltersStore.getState().setField("minAge", 74);
    const { minAge } = useFiltersStore.getState();

    expect(minAge).toBe(74);
  });

  test('set new value on "gender" field', () => {
    useFiltersStore.getState().setField("genders", [1, 2]);
    const { genders } = useFiltersStore.getState();

    expect(genders).toEqual([1, 2]);
  });

  test('set new value on "tags" field', () => {
    const newTag = { id: "0", name: "newTag", isLevelRequired: false };
    useFiltersStore.getState().setField("tags", [newTag]);
    const { tags } = useFiltersStore.getState();

    expect(tags).toEqual([newTag]);
  });

  

  test("reset distance value to the default value", () => {
    useFiltersStore.getState().setField("distance", 150);
    useFiltersStore.getState().reset();

    const { distance } = useFiltersStore.getState();

    expect(distance).toBe(50);
  });
});
