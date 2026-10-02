import styles from "./AppLayout.module.css";
import { AppContainer } from "../AppContainer/AppContainer";
import { AppContent } from "../AppContent/AppContent";
import { Outlet } from "react-router-dom";
import { LoadingScreen } from "../../views/LoadingScreen/LoadingScreen";
import { useRefreshTokenLogic } from "../../hooks/useRefreshTokenLogic";
import { useSSENotifications } from "../../hooks/useSSENotifications";

export const AppLayout = () => {
  const { isLoading } = useRefreshTokenLogic();
  useSSENotifications();

  return (
    <>
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <div className={styles.appLayout}>
          <AppContainer>
            <AppContent>
              <Outlet />
            </AppContent>
          </AppContainer>
        </div>
      )}
    </>
  );
};
