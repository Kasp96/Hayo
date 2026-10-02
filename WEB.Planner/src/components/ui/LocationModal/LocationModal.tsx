import { Dispatch, Fragment, SetStateAction } from "react";
import { EditProfileState } from "@/types";
import styles from "./LocationModal.module.css";
import { Loader } from "@/components/ui/Loader/Loader";
import { useLocationLogicForEditProfile } from "@/components/main/MainEditProfile/ProfileAttributes/useLocationLogicForEditProfile";

interface Props {
  initialValues: EditProfileState | null;
  setInitialValues: Dispatch<SetStateAction<EditProfileState | null>>;
}

export const LocationModal = ({ initialValues, setInitialValues }: Props) => {
  const {
    inputValue,
    citiesList,
    isLoading,
    handleCitySelect,
    handleUseGeolocation,
    handleInputChange,
  } = useLocationLogicForEditProfile(
    initialValues as EditProfileState,
    setInitialValues as Dispatch<SetStateAction<EditProfileState>>
  );

  return (
    <div className={styles.location}>
      <button onClick={handleUseGeolocation}>Use current location</button>
      <div className={styles.locationWrapper}>
        <input
          onChange={(e) => {
            handleInputChange(e.target.value);
          }}
          id="location"
          name="location"
          type="text"
          placeholder="Enter your City"
          value={inputValue}
        />
        {isLoading ? (
          <Loader />
        ) : (
          <ul className={citiesList.length ? "" : styles.hidden}>
            {citiesList.map((city) => (
              <Fragment key={city.id}>
                <li
                  onClick={() => {
                    handleCitySelect(city);
                  }}
                >
                  {city.fullName}
                </li>
                <div className={styles.separator}></div>
              </Fragment>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
