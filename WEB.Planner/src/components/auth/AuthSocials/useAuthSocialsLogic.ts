import React, { useState } from "react";
import { BACK_END_URL, endpoints } from "@/constants/api";
import { handleApiError } from "@/utils/apiErrorHandler";

export const useAuthSocialsLogic = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleOauth2Login = (e: React.MouseEvent<HTMLImageElement>) => {
    setIsLoading(true);
    const provider = (e.target as HTMLElement).dataset.provider;
    if (!provider) return;
    try {
      window.location.href = `${BACK_END_URL}/${endpoints.login}/${provider}`;
    } catch (err) {
      setIsLoading(false);
      handleApiError(err)
    }
  };

  return {
    isLoading,
    handleOauth2Login,
  };
};
