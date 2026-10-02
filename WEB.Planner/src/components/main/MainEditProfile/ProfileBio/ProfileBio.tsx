import { Dispatch, SetStateAction, useRef } from "react";
import { EditProfileState, PatchUserEditProfileRequest } from "@/types";
import styles from "./ProfileBio.module.css";
import { buildPatchPayload } from "@/utils/buildPatchPayload";

interface Props {
  initialValues: EditProfileState;
  setInitialValues: Dispatch<SetStateAction<EditProfileState | null>>;
  handleSaveProfile: (request: PatchUserEditProfileRequest) => Promise<void>;
}

export const ProfileBio = ({
  initialValues,
  setInitialValues,
  handleSaveProfile,
}: Props) => {
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const max = 300;
  return (
    <div className={styles.bioSection}>
      <h3>Bio</h3>
      <p>Tell others a bit about yourself.</p>
      <div className={styles.textAreaBox}>
        <textarea
          onChange={(e) => {
            const newBio = e.target.value;
            setInitialValues((prev) => {
              if (!prev) return prev;
              return {
                ...prev,
                bio: newBio,
              };
            });

            clearTimeout(debounceRef.current);
            debounceRef.current = setTimeout(() => {
              handleSaveProfile(
                buildPatchPayload({ ...initialValues, bio: newBio }),
              );
            }, 1000);
          }}
          value={initialValues.bio || ""}
          maxLength={300}
          placeholder="Bio"
          name="bio"
          id="bio"
        ></textarea>
        <span className={styles.maxLength}>
          {max - (initialValues.bio?.length || 0)}
        </span>
      </div>
    </div>
  );
};
