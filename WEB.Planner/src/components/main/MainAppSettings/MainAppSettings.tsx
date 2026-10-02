import { Dispatch, SetStateAction } from "react";
import { EditProfileState } from "@/types";
import styles from "./MainAppSettings.module.css";
import { AccountSettings } from "./AccountSettings/AccountSettings";
import { AppLogo } from "./AppLogo/AppLogo";
import { ContactUs } from "./ContactUs/ContactUs";
import { CookiesPolicy } from "./CookiesPolicy/CookiesPolicy";
import { Notifications } from "./Notifications/Notifications";
import { Others } from "./Others/Others";
import { AccountActions } from "./AccountSettings/AccountActions/AccountActions";
import { VIEWS } from "@/constants/mainSections";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleLeft } from "@fortawesome/free-solid-svg-icons";

interface Props {
  setView: Dispatch<SetStateAction<string>>;
  initialValues: EditProfileState;
  setInitialValues: Dispatch<SetStateAction<EditProfileState | null>>;
  setActiveAttributeIndex: Dispatch<SetStateAction<number | null>>;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
}

export const MainAppSettings = ({
  setView,
  initialValues,
  setInitialValues,
  setActiveAttributeIndex,
  setIsModalOpen,
}: Props) => {
  return (
    <div className={styles.settings}>
      <div className={styles.header}>
        <FontAwesomeIcon
          className={styles.returnIcon}
          onClick={() => {
            setView(VIEWS.MAIN);
          }}
          icon={faCircleLeft}
        />
        <h2>Settings</h2>
      </div>
      <div className={styles.body}>
        <AccountSettings
          initialValues={initialValues}
          setInitialValues={setInitialValues}
          setActiveAttributeIndex={setActiveAttributeIndex}
          setIsModalOpen={setIsModalOpen}
        />
        <Notifications />
        <ContactUs />
        <CookiesPolicy />
        <Others />
      </div>
      <div className={styles.footer}>
        <AppLogo />
        <AccountActions />
      </div>
    </div>
  );
};
