import { Dispatch, SetStateAction } from "react";
import { EditProfileState, PatchUserEditProfileRequest } from "@/types";
import { AttributeType } from "@/constants/profileAttributes";
import styles from "./MainEditProfile.module.css";
import { VIEWS } from "@/constants/mainSections";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-regular-svg-icons";
import { ProfilePhotos } from "./ProfilePhotos/ProfilePhotos";
import { ProfileBio } from "./ProfileBio/ProfileBio";
import { ProfileAttributes } from "./ProfileAttributes/ProfileAttributes";
import { ProfileLanguages } from "./ProfileLanguages/ProfileLanguages";
import { faCircleLeft } from "@fortawesome/free-solid-svg-icons";

interface Props {
  initialValues: EditProfileState;
  setInitialValues: Dispatch<SetStateAction<EditProfileState | null>>;
  setView: Dispatch<SetStateAction<string>>;
  handleRemovePhoto: (index: number) => void;
  handleAddOrReplacePhoto: (
    index: number,
    file: File,
    MAX_PHOTOS: number,
  ) => void;
  attributes: AttributeType[];
  setActiveAttributeIndex: Dispatch<SetStateAction<number | null>>;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
  handleSaveProfile: (request: PatchUserEditProfileRequest) => Promise<void>;
}

export const MainEditProfile = ({
  initialValues,
  setInitialValues,
  setView,
  handleRemovePhoto,
  handleAddOrReplacePhoto,
  attributes,
  setActiveAttributeIndex,
  setIsModalOpen,
  handleSaveProfile,
}: Props) => {
  return (
    <div className={styles.section}>
      <div className={styles.header}>
        <FontAwesomeIcon
          onClick={() => {
            setView(VIEWS.MAIN);
          }}
          className={styles.returnIcon}
          icon={faCircleLeft}
        />
        <h2>Edit Profile</h2>
      </div>
      <div className={styles.userVerifiedSection}>
        <div>
          <FontAwesomeIcon icon={faCircleCheck} />
          <p>Profile verified</p>
        </div>
        <p>verified</p>
      </div>
      <div className={styles.body}>
        <ProfilePhotos
          initialValues={initialValues}
          handleRemovePhoto={handleRemovePhoto}
          handleAddOrReplacePhoto={handleAddOrReplacePhoto}
        />
        <ProfileBio
          initialValues={initialValues}
          setInitialValues={setInitialValues}
          handleSaveProfile={handleSaveProfile}
        />
        <ProfileAttributes
          attributes={attributes}
          setActiveAttributeIndex={setActiveAttributeIndex}
          setIsModalOpen={setIsModalOpen}
        />
        <ProfileLanguages
          initialValues={initialValues}
          setIsModalOpen={setIsModalOpen}
          setActiveAttributeIndex={setActiveAttributeIndex}
        />
      </div>
    </div>
  );
};
