import { faAngleRight, faPersonWalkingLuggage } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Row } from "@/components/ui/Row/Row";

export const TravelMode = () => {
  return (
    <Row
      icon={faPersonWalkingLuggage}
      label="Travel Mode"
      value={<FontAwesomeIcon icon={faAngleRight} />}
    />
  );
};
