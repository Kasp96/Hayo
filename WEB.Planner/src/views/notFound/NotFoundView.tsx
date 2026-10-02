import { Header } from "../../components/ui/Header/Header";
import styles from "./NotFoundView.module.css";

export const NotFoundView = () => {
  return (
    <>
      <Header />
      <div className={styles.notFound}>
        <h2>Error 404</h2>
        <p>Page not found</p>
      </div>
    </>
  );
};
