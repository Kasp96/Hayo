import styles from "./AuthLinks.module.css";
import { Link } from "react-router-dom";

interface Props {
  firstLinkHidden?: boolean;
  secondLinkHidden?: boolean
}


export const AuthLinks = ({ firstLinkHidden, secondLinkHidden }: Props) => {
  const isCentered = firstLinkHidden || secondLinkHidden;

  return (
    <div className={`${styles.links} ${isCentered ? styles.centered : ""}`}>
      <Link className={`${firstLinkHidden ? styles.hidden : ""}`} to="/">
        Back to Log In
      </Link>
      <Link
        className={`${secondLinkHidden ? styles.hidden : ""}`}
        to="/sign-up"
      >
        Create Account
      </Link>
    </div>
  );
};
