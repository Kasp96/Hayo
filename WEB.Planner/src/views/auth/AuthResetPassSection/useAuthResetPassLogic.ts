import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { resetPass } from "@/api/auth";
import {
  PASSWORD_REGEX,
  PassStrengthType,
  passStrengthArr,
} from "@/constants/regex";
import { handleApiError } from "@/utils/apiErrorHandler";

export const useAuthResetPassLogic = () => {
  const [pass, setPass] = useState<string>("");
  const [confirmPass, setConfirmPass] = useState<string>("");
  const [isPasswordChanged, setIsPasswordChanged] = useState<boolean>(false);
  const [passStrength, setPassStrength] = useState<PassStrengthType>(
    passStrengthArr[0],
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");
  const uid = searchParams.get("uid");

  const [errors, setErrors] = useState({
    pass: { text: "", visible: false },
    confirmPass: { text: "", visible: false },
  });

  useEffect(() => {
    if (!token || !uid) {
      navigate("/not-found");
    }
  }, [token, uid, navigate]);

  const checkPassStrength = (value: string) => {
    const { strong, medium, weak } = PASSWORD_REGEX;

    if (strong.test(value)) {
      setPassStrength(passStrengthArr[3]);
    } else if (medium.test(value)) {
      setPassStrength(passStrengthArr[2]);
    } else if (weak.test(value)) {
      setPassStrength(passStrengthArr[1]);
    } else if (value.length === 0) {
      setPassStrength(passStrengthArr[0]);
    }
  };

  const handleResetPass = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pass === "" && confirmPass === "") {
      setErrors((prev) => ({
        ...prev,
        pass: {
          text: "Password must not be empty",
          visible: true,
        },
        confirmPass: {
          text: "Please confirm password",
          visible: true,
        },
      }));
      return;
    }
    if (pass !== "" && confirmPass === "") {
      setErrors((prev) => ({
        ...prev,
        pass: { text: "", visible: false },
        confirmPass: { text: "Please confirm password", visible: true },
      }));
      return;
    }
    if (pass !== confirmPass) {
      setErrors((prev) => ({
        ...prev,
        pass: { text: "Passwords do not match", visible: true },
        confirmPass: { text: "Passwords do not match", visible: true },
      }));
      return;
    }
    setIsLoading(true);
    try {
      await resetPass(uid!, token!, pass);
      setIsPasswordChanged(true);
    } catch (err) {
      handleApiError(err)
    }
    setIsLoading(false);
  };
  return {
    pass,
    setPass,
    confirmPass,
    setConfirmPass,
    isPasswordChanged,
    handleResetPass,
    checkPassStrength,
    errors,
    setErrors,
    passStrength,
    isLoading,
  };
};
