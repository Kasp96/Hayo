import styles from "../MainProfile.module.css";
import { EditProfileState } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { calculateAge } from "@/components/profileSetup/PersonalInfoStep/calculateAge";
import { convertHttpsToHttp } from "@/utils/convertHttpsToHttp";

interface Props {
  initialValues: EditProfileState;
}

export const ProfileHeader = ({ initialValues }: Props) => {
  return (
    <div className={styles.header}>
      <div className={styles.imgBox}>
        <img src={convertHttpsToHttp(initialValues.picturePresignedUrl)} alt="user profile photo" />
        <button className={styles.userVerified}>
          <FontAwesomeIcon icon={faCheck} />
        </button>
      </div>

      <h2 className={styles.userName}>
        {initialValues.firstName}
        <span className={styles.age}>
          , {calculateAge(initialValues.birthDate)}
        </span>
      </h2>
    </div>
  );
};
