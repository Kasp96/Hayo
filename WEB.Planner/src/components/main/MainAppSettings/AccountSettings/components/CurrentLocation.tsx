import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { Row } from "@/components/ui/Row/Row";

export const CurrentLocation = () => {
  return <Row icon={faLocationDot} label="Location" value="Karpacz" />;
};
