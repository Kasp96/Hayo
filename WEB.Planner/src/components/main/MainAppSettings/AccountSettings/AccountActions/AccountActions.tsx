import styles from "./AccountActions.module.css";
import { Row } from "@/components/ui/Row/Row";
import { useAccountActionsLogic } from "./useAccountActionsLogic";

export const AccountActions = () => {
  const { handleLogout } = useAccountActionsLogic();

  return (
    <div className={styles.section}>
      <Row onClick={handleLogout} footerBtn={true} label="Logout" />
      <Row footerBtn={true} deleteAcc={true} label="Delete Account" />
    </div>
  );
};
