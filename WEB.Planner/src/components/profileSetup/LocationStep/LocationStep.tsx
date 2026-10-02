import { Dispatch, SetStateAction } from "react";
import styles from "./LocationStep.module.css";
import { useLocationLogic } from "./useLocationLogic";
import { useAuthStore } from "@/store/auth/useAuthStore";
import { LocationHeader } from "./components/LocationHeader";
import { LocationInput } from "./components/LocationInput";
import { DropdownMenu } from "./components/DropdownMenu";
import { GeoButton } from "./components/GeoButton";

interface Props {
  setIsButtonDisabled: Dispatch<SetStateAction<boolean>>;
}

export const LocationStep = ({ setIsButtonDisabled }: Props) => {
  const token = useAuthStore.getState().token;

  const {
    inputValue,
    citiesList,
    isLoading,
    handleCitySelect,
    handleUseGeolocation,
    handleInputChange,
  } = useLocationLogic({ setIsButtonDisabled, token });

  return (
    <div className={styles.wrapper}>
      <LocationHeader />

      <div className={styles.searchContainer}>
        <LocationInput
          handleInputChange={handleInputChange}
          inputValue={inputValue}
          isLoading={isLoading}
        />

        <DropdownMenu
          isLoading={isLoading}
          citiesList={citiesList}
          handleCitySelect={handleCitySelect}
        />
      </div>

      <div className={styles.divider}>
        <span className={styles.dividerLine} />
        <span className={styles.dividerText}>or</span>
        <span className={styles.dividerLine} />
      </div>

      <GeoButton handleUseGeolocation={handleUseGeolocation} />
    </div>
  );
};
