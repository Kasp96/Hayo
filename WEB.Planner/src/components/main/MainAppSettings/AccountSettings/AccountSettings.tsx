import { Dispatch, SetStateAction } from "react";
import { EditProfileState } from "@/types";
import styles from "./AccountSettings.module.css";
import { SliderRow } from "@/components/ui/SliderRow/SliderRow";
import { ToggleRow } from "@/components/ui/ToggleRow/ToggleRow";
import { PhoneNumber } from "./components/PhoneNumber";
import { CurrentLocation } from "./components/CurrentLocation";
import { TravelMode } from "./components/TravelMode";

interface Props {
  initialValues: EditProfileState;
  setInitialValues: Dispatch<SetStateAction<EditProfileState | null>>;
  setActiveAttributeIndex: Dispatch<SetStateAction<number | null>>;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
}

export const AccountSettings = ({
  initialValues,
  setInitialValues,
  setActiveAttributeIndex,
  setIsModalOpen,
}: Props) => {
  return (
    <div className={styles.section}>
      <h3>Account Settings</h3>
      <PhoneNumber
        initialValues={initialValues}
        setActiveAttributeIndex={setActiveAttributeIndex}
        setIsModalOpen={setIsModalOpen}
      />
      <CurrentLocation />
      <TravelMode />
      <SliderRow
        initialValues={initialValues}
        setInitialValues={setInitialValues}
        label="Max Distance"
      />
      <ToggleRow
        initialValues={initialValues}
        setInitialValues={setInitialValues}
        label="Hide My Profile"
      />
    </div>
  );
};
