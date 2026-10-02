import styles from "./Loader.module.css";
import { OrbitProgress } from "react-loading-indicators";

interface Props {
  smallLoader?: boolean;
  loadingScreenLoader?: boolean;
  white?: boolean;
}

export const Loader = ({ smallLoader, loadingScreenLoader }: Props) => {
  return (
    <div
      data-testid="loader"
      className={`${styles.loader} ${smallLoader ? styles.smallLoader : ""}  ${
        loadingScreenLoader ? styles.loadingScreenLoader : ""
      }`}
    >
      <OrbitProgress
        variant="track-disc"
        color="#8f8f8f"
        size="medium"
        text=""
        textColor=""
      />
    </div>
  );
};
