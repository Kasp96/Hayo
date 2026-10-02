import styles from "./Others.module.css";
import { Row } from "@/components/ui/Row/Row";

export const Others = () => {
  return (
    <div className={styles.section}>
      <h3>Others</h3>
      <Row label="Licenses" />
      <Row label="Terms of Use" />
    </div>
  );
};
