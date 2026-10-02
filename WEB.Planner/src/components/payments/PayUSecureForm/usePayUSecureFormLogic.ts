import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { postSubscriptions } from "@/api/subscriptions";
import { VIEWS } from "@/constants/mainSections";
import { handleApiError } from "@/utils/apiErrorHandler";

interface Props {
  activeSubscriptionId: string | undefined;
  activeBillingIndex: number | null;
  setIsSubscriptionShown: Dispatch<SetStateAction<boolean>>;
  setView: Dispatch<SetStateAction<string>>;
  setIsPayUOpen: Dispatch<SetStateAction<boolean>>;
  setStep: Dispatch<SetStateAction<number>>;
}

export const usePayUSecureFormLogic = ({
  activeSubscriptionId,
  activeBillingIndex,
  setIsSubscriptionShown,
  setView,
  setIsPayUOpen,
  setStep,
}: Props) => {
  const payuRef = useRef<any>(null);
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!(window as any).PayU) return;

    const optionsForms = {
      cardIcon: true,
      style: {
        basic: {
          fontSize: "24px",
        },
      },
      placeholder: {
        number: "",
        date: "MM/YY",
        cvv: "",
      },
      lang: "pl",
    };

    const payuSdkForms = (window as any).PayU("500122", {
      dev: true,
    });
    const secureForms = payuSdkForms.secureForms();

    const cardNumber = secureForms.add("number", optionsForms);
    const cardDate = secureForms.add("date", optionsForms);
    const cardCvv = secureForms.add("cvv", optionsForms);

    cardNumber.render("#payu-card-number");
    cardDate.render("#payu-card-date");
    cardCvv.render("#payu-card-cvv");

    payuRef.current = payuSdkForms;
  }, []);

  const tokenize = async () => {
    setToken(null);
    setError(null);

    if (!activeSubscriptionId) {
      setError("No plan selected");
      return;
    }

    if (activeBillingIndex == null) {
      setError("Please select a billing option");
      return;
    }

    if (!payuRef.current) return;

    setIsLoading(true);

    try {
      const res = await payuRef.current.tokenize("MULTI");

      if (res.status === "SUCCESS") {
        const secureFormToken = res.body.token;
        setToken(res.body.token);

        const consentRecurringPayments = activeBillingIndex === 1;

        try {
          const data = await postSubscriptions(
            activeSubscriptionId,
            secureFormToken,
            consentRecurringPayments,
          );
          if (data?.redirectUri) {
            window.open(data.redirectUri, "_blank", "noopener,noreferrer");
          }
          setIsSubscriptionShown(false);
          setIsPayUOpen(false);
          setStep(0);
          setView(VIEWS.MAIN);
        } catch (err) {
          handleApiError(err)
        }
      } else {
        const messages = res.error.messages.map((e: { message: string }) => e.message);
        setError(messages.join(", "));
      }
    } catch (err) {
      handleApiError(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return { tokenize, token, error, isLoading };
};
