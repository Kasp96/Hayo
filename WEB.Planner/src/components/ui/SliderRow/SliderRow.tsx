import { Dispatch, SetStateAction, useState } from "react";
import { EditProfileState } from "@/types";
import styles from "./SliderRow.module.css";
import { patchUserEditProfile } from "@/api/settings";
import { buildPatchPayload } from "@/utils/buildPatchPayload";

interface Props {
  label: string;
  initialValues: EditProfileState;
  setInitialValues: Dispatch<SetStateAction<EditProfileState | null>>;
}

export const SliderRow = ({
  label,
  initialValues,
  setInitialValues,
}: Props) => {
  const [value, setValue] = useState(initialValues.maxDistance);

  return (
    <div className={styles.distance}>
      <h4>
        {label}: {value} km
      </h4>
      <input
        className={styles.slider}
        type="range"
        min={0}
        max={200}
        value={initialValues.maxDistance}
        onChange={(e) => {
          const newMaxDistance = Number(e.target.value);
          setValue(newMaxDistance);
          ``;
          setInitialValues((prev) => {
            if (!prev) return prev;

            return {
              ...prev,
              maxDistance: newMaxDistance,
            };
          });
        }}
        onTouchEnd={(e) => {
          e.preventDefault();
          const newMaxDistance = Number((e.target as HTMLInputElement).value);
          patchUserEditProfile(
            buildPatchPayload(initialValues, { maxDistance: newMaxDistance }),
          );
        }}
        onPointerUp={(e) => {
          if (e.pointerType === "touch") return;
          const newMaxDistance = Number((e.target as HTMLInputElement).value);
          patchUserEditProfile(
            buildPatchPayload(initialValues, { maxDistance: newMaxDistance }),
          );
        }}
        onKeyUp={(e) => {
          const newMaxDistance = Number((e.target as HTMLInputElement).value);
          patchUserEditProfile(
            buildPatchPayload(initialValues, { maxDistance: newMaxDistance }),
          );
        }}
      />
    </div>
  );
};
