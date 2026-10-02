import { Dispatch, SetStateAction, useState } from "react";
import { EditProfileState } from "@/types";
import { patchUserEditProfile } from "@/api/settings";
import styles from "./ToggleRow.module.css";

interface Props {
  label: string;
  initialValues: EditProfileState;
  setInitialValues: Dispatch<SetStateAction<EditProfileState | null>>;
}

export const ToggleRow = ({
  label,
  initialValues,
  setInitialValues,
}: Props) => {
  const [active, setActive] = useState<boolean>(false);

  return (
    <div className={`${styles.row} ${styles.toggleContainer}`}>
      <div>
        <p>{label}</p>
      </div>

      <label className={styles.toggleWrapper}>
        <input
          type="checkbox"
          checked={initialValues.hideProfile}
          onChange={() => {
            const newHideProfile = !initialValues.hideProfile;

            setActive(!active);
            setInitialValues((prev) => {
              if (!prev) return prev;

              return {
                ...prev,
                hideProfile: newHideProfile,
              };
            });

            patchUserEditProfile({
              newPhotos: initialValues.newPhotos.filter(
                (f): f is File => f !== null,
              ),
              gender: initialValues.gender ?? undefined,
              trainingFrequency: initialValues.trainingFrequency ?? undefined,
              handedness: initialValues.handedness ?? undefined,
              height: initialValues.height ?? undefined,
              phoneNumber: initialValues.phoneNumber ?? undefined,
              bio: initialValues.bio,
              latitude: initialValues.latitude ?? undefined,
              photoIdsToDelete: initialValues.photoIdsToDelete,
              languageCodes: initialValues.languageCodes,
              longitude: initialValues.longitude ?? undefined,
              mainPhotoId: initialValues.mainPhotoId,
              maxDistance: initialValues.maxDistance,
              hideProfile: newHideProfile,
            });
          }}
        />
        <span className={styles.toggle}></span>
      </label>
    </div>
  );
};
