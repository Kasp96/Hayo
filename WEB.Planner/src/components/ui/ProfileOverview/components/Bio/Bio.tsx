import styles from "../../ProfileOverview.module.css";
import bioStyles from "./Bio.module.css";
import { ProfileOverview } from "@/types";

interface Props {
  user: ProfileOverview;
}
export const Bio = ({ user }: Props) => {
  return (
    <>
      <section className={styles.card}>
        <p className={styles.sectionLabel}>About</p>
        <p className={bioStyles.bio}>{user.bio}</p>
      </section>
    </>
  );
};
