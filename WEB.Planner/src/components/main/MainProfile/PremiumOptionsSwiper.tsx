import { Dispatch, Fragment, SetStateAction, useEffect, useState } from "react";
import { Subscription } from "@/types";
import styles from "./MainProfile.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX, faCheck } from "@fortawesome/free-solid-svg-icons";
import { useKeenSlider } from "keen-slider/react";
import { FEATURES } from "@/constants/premiumOptions";

interface Props {
  subscriptions: Subscription[];
  setIsSubscriptionShown: Dispatch<SetStateAction<boolean>>;
}

export const PremiumOptionsSwiper = ({
  subscriptions,
  setIsSubscriptionShown,
}: Props) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sliderRef, instanceRef] = useKeenSlider(
    {
      slideChanged() {
        const currentIndex = instanceRef.current!.track.details.rel;
        setCurrentIndex(currentIndex);
      },
      slides: {
        perView: 1,
        spacing: 15,
      },
      loop: true,
    },
    [],
  );

  useEffect(() => {
    if (instanceRef.current) {
      instanceRef.current.update();
    }
  }, [subscriptions, instanceRef]);
  return (
    <>
      <div ref={sliderRef} className={`${styles.premiumOptions} keen-slider`}>
        {subscriptions.map((subscription) => {
          return (
            <div
              key={subscription.id}
              className={`${styles.option} keen-slider__slide number-slide1`}
            >
              <h3>{subscription.name}</h3>

              <div className={styles.optionFeatures}>
                <div className={styles.comparisonGrid}>
                  <span></span>
                  <span className={styles.columnTitle}>Free</span>
                  <span className={styles.columnTitle}>Premium</span>

                  {FEATURES.map((f, i) => (
                    <Fragment key={i}>
                      <span className={styles.feature}>{f.label}</span>
                      <FontAwesomeIcon icon={f.free ? faCheck : faX} />
                      <FontAwesomeIcon icon={f.premium ? faCheck : faX} />
                    </Fragment>
                  ))}
                </div>
              </div>
              <button onClick={() => setIsSubscriptionShown(true)}>
                Discover {subscription.name}
              </button>
            </div>
          );
        })}
      </div>
      <div className={styles.dots}>
        {subscriptions.map((_, index) => {
          return (
            <button
              key={index}
              className={`${styles.dot} ${
                index === currentIndex ? styles.active : ""
              }`}
            ></button>
          );
        })}
      </div>
    </>
  );
};
