import { Dispatch, SetStateAction } from "react";
import styles from "./SecureForm.module.css";
import { Loader } from "../../ui/Loader/Loader";
import { usePayUSecureFormLogic } from "./usePayUSecureFormLogic";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRotateLeft } from "@fortawesome/free-solid-svg-icons";

interface Props {
  activeBillingIndex: number | null;
  activeSubscriptionId: string | undefined;
  setIsSubscriptionShown: Dispatch<SetStateAction<boolean>>;
  setView: Dispatch<SetStateAction<string>>;
  setIsPayUOpen: Dispatch<SetStateAction<boolean>>;
  setStep: Dispatch<SetStateAction<number>>
}

export const PayUSecureForm = ({
  activeBillingIndex,
  activeSubscriptionId,
  setIsSubscriptionShown,
  setView,
  setIsPayUOpen,
  setStep,
}: Props) => {
  const { tokenize, token, error, isLoading } = usePayUSecureFormLogic({
    activeSubscriptionId,
    activeBillingIndex,
    setIsSubscriptionShown,
    setView,
    setIsPayUOpen,
    setStep,
  });

  return (
    <>
      {isLoading && <Loader white={true} />}
      <section className={styles.container}>
        <div className={styles.header}>
          <button
            type="button"
            onClick={() => setIsPayUOpen(false)}
            className={styles.navButton}
          >
            <FontAwesomeIcon icon={faArrowRotateLeft} />
          </button>
          <h2>Payment</h2>
        </div>

        <div className={styles.cardContainer}>
          <aside>Card Number</aside>
          <div className={styles.payuCardForm} id="payu-card-number"></div>

          <div className={styles.cardDetails}>
            <div className={styles.expiration}>
              <aside>Valid Thru</aside>
              <div className={styles.payuCardForm} id="payu-card-date"></div>
            </div>

            <div className={styles.cvv}>
              <aside>CVV</aside>
              <div className={styles.payuCardForm} id="payu-card-cvv"></div>
            </div>
          </div>
        </div>

        <button className={styles.button} onClick={tokenize}>
          Tokenize
        </button>

        {token && <div className={styles.responseSuccess}>{token}</div>}

        {error && <div className={styles.responseError}>{error}</div>}
      </section>
    </>
  );
};
