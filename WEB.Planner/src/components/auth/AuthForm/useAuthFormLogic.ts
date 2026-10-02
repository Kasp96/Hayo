import { useState } from "react";
import { modes } from "@/constants/api";
import { mapAuthError } from "./errorMapper";
import { useNavigate } from "react-router-dom";
import { useEmailStore } from "@/store/authFlow/useEmailStore";
import { useAuthStore } from "@/store/auth/useAuthStore";
import { getUserProfile } from "@/api/userProfile";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { loginSchema, registerSchema, AuthSchema } from "./authForm.schema";
import { zodResolver } from "@hookform/resolvers/zod";

interface Props {
  mode: "login" | "register";
  setHasEmailBeenSent?: () => void;
}

export const useAuthFormLogic = ({ mode, setHasEmailBeenSent }: Props) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const schema = mode === "register" ? registerSchema : loginSchema;

  const { register, handleSubmit, formState, setError } = useForm<AuthSchema>({
    resolver: zodResolver(schema),
  });

  const handleFormSubmit = async (data: AuthSchema) => {
    localStorage.removeItem("token");

    setIsLoading(true);
    try {
      const { fn } = modes[mode];
      const { data: responseData } = await fn(data.email, data.password);

      if (mode === "login") {
        localStorage.setItem("token", responseData);
        useAuthStore.getState().setToken(responseData);
        await handleCheckData();
      } else if (mode === "register") {
        useEmailStore.getState().setEmail(data.email);
        navigate("/users/verify-pending");
      }

      setHasEmailBeenSent?.();
    } catch (err) {
      const { message, fields } = mapAuthError(err, {
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword ?? "",
        mode,
      });
      fields.forEach((field) =>
        setError(field as keyof AuthSchema, { message }),
      );
      setIsLoading(false);
    }
  };

  const handleCheckData = async () => {
    try {
      await getUserProfile();
      navigate("/main");
    } catch (err) {
      const error = err as { status?: number; body?: string };
      if (error.status === 404) {
        try {
          const errorData = JSON.parse(error.body || "{}");
          if (errorData.title === "UserProfiles.NotFound") {
            navigate("/profile-setup");
            setIsLoading(false);
            return;
          }
        } catch {
          navigate("/profile-setup");
          setIsLoading(false);
          return;
        }
      }
      toast.error("Something went wrong. Please try again.");
      setIsLoading(false);
    }
  };
  return {
    handleFormSubmit,
    isLoading,
    register,
    handleSubmit,
    formState,
  };
};
