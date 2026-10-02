import { EditProfileState } from "@/types";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { Row } from "@/components/ui/Row/Row";
import { Dispatch, SetStateAction } from "react";

interface Props {
  initialValues: EditProfileState;
  setActiveAttributeIndex: Dispatch<SetStateAction<number | null>>;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
}

export const PhoneNumber = ({
  initialValues,
  setActiveAttributeIndex,
  setIsModalOpen,
}: Props) => {
  return (
    <Row
      onClick={() => {
        setActiveAttributeIndex(5);
        setIsModalOpen(true);
      }}
      icon={faPhone}
      label="Phone Number"
      value={initialValues.phoneNumber ?? "-"}
    />
  );
};
