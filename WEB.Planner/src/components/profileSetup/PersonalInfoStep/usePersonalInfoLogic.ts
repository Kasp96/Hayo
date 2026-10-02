import { useEffect, useState, Dispatch, SetStateAction } from "react";
import { useProfileStore } from "@/store/profile/useProfileStore";
import { calculateAge } from "./calculateAge";
import toast from "react-hot-toast";

interface Props {
  firstName: string;
  setIsButtonDisabled: Dispatch<SetStateAction<boolean>>;
}

export const usePersonalInfoLogic = ({
  firstName,
  setIsButtonDisabled,
}: Props) => {
  const [userAge, setUserAge] = useState("");
  const birthDate = useProfileStore((state) => state.birthDate);
  const gender = useProfileStore((state) => state.gender);
  const setField = useProfileStore((state) => state.setField);

  useEffect(() => {
    if (!birthDate) return;
    const age = calculateAge(birthDate);

    if (Number(age) < 15) {
      toast.error("You must be at least 15 years old.");
      setField("birthDate", "");
      setUserAge("");
      return;
    }
    setUserAge(age);
  }, [birthDate, setField]);

  useEffect(() => {
    setIsButtonDisabled(false);
    if (!firstName || !birthDate || gender === null) setIsButtonDisabled(true);
  }, [firstName, birthDate, gender, setIsButtonDisabled]);

  const handleSelect = (value: number) => {
    setField("gender", value);
  };

  return {
    userAge,
    gender,
    birthDate,
    handleSelect,
    setField,
  };
};
