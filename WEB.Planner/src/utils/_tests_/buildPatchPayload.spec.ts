import { buildPatchPayload } from "../buildPatchPayload";
import { EditProfileState } from "@/types";

describe("buildPatchPayload", () => {
  test("when gender is null, the result should have gender as undefined", () => {
    const data: EditProfileState = {
      newPhotos: [],
      gender: null,
      trainingFrequency: null,
      handedness: null,
      height: null,
      phoneNumber: null,
      bio: "",
      latitude: null,
      photoIdsToDelete: [],
      languageCodes: [],
      longitude: null,
      mainPhotoId: "",
      photos: [],
      birthDate: "",
      hideProfile: false,
      maxDistance: 0,
    };

    const result = buildPatchPayload(data);

    expect(result.gender).toBeUndefined();
  });

  test("when height is 178, the result should have height as 178", () => {
    const data: EditProfileState = {
      newPhotos: [],
      gender: null,
      trainingFrequency: null,
      handedness: null,
      height: 178,
      phoneNumber: null,
      bio: "",
      latitude: null,
      photoIdsToDelete: [],
      languageCodes: [],
      longitude: null,
      mainPhotoId: "",
      photos: [],
      birthDate: "",
      hideProfile: false,
      maxDistance: 0,
    };

    const result = buildPatchPayload(data);

    expect(result.height).toBe(178);
  });

  test("when newPhotos contains nulls and Files, nulls should be removed", () => {
    const file1 = new File([""], "photo1.jpg");
    const file2 = new File([""], "photo2.jpg");

    const data: EditProfileState = {
      newPhotos: [file1, null, file2, null],
      gender: null,
      trainingFrequency: null,
      handedness: null,
      height: null,
      phoneNumber: null,
      bio: "",
      latitude: null,
      photoIdsToDelete: [],
      languageCodes: [],
      longitude: null,
      mainPhotoId: "",
      photos: [],
      birthDate: "",
      hideProfile: false,
      maxDistance: 0,
    };

    const result = buildPatchPayload(data);

    expect(result.newPhotos).toEqual([file1, file2]);
  });

  test("when bio is set, the result should contain that bio", () => {
    const data: EditProfileState = {
      newPhotos: [],
      gender: null,
      trainingFrequency: null,
      handedness: null,
      height: null,
      phoneNumber: null,
      bio: "Hello world",
      latitude: null,
      photoIdsToDelete: [],
      languageCodes: [],
      longitude: null,
      mainPhotoId: "",
      photos: [],
      birthDate: "",
      hideProfile: false,
      maxDistance: 0,
    };

    const result = buildPatchPayload(data);

    expect(result.bio).toBe("Hello world");
  });

  test("overrides should take precedence over computed values", () => {
    const data: EditProfileState = {
      newPhotos: [],
      gender: null,
      trainingFrequency: null,
      handedness: null,
      height: null,
      phoneNumber: null,
      bio: "",
      latitude: null,
      photoIdsToDelete: [],
      languageCodes: [],
      longitude: null,
      mainPhotoId: "",
      photos: [],
      birthDate: "",
      hideProfile: false,
      maxDistance: 0,
    };

    const result = buildPatchPayload(data, { maxDistance: 35 });

    expect(result.maxDistance).toBe(35);
  });
});
