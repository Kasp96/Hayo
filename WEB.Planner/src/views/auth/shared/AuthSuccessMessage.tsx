import styles from "../shared/AuthShared.module.css";
import { AuthHeader } from "@/components/auth/AuthHeader/AuthHeader";
import { AuthHeading } from "@/components/auth/AuthHeading/AuthHeading";
import { Button } from "@/components/ui/Button/Button";
import { Link } from "react-router-dom";
import HAYO_THEME from "@/assets/theme1.png";

interface Props {
  title?: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}

export const AuthSuccessMessage = ({
  title = "You're all set!",
  description,
  buttonText,
  buttonLink,
}: Props) => {
  return (
    <>
      <AuthHeader>Hayo</AuthHeader>
      <img className={styles.theme} src={HAYO_THEME} alt="theme image" />
      <AuthHeading size="size2xl">{title}</AuthHeading>
      <p>{description}</p>
      <Link to={buttonLink}>
        <Button fullWidth purple>
          {buttonText}
        </Button>
      </Link>
    </>
  );
};
