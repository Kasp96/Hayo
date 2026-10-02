import styles from "./FeaturesSlider.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { Dispatch, SetStateAction } from "react";
import { FullFeatureType } from "@/constants/premiumOptions";

interface Props {
  isVisible: boolean;
  setCurrentFeatureIndex: Dispatch<SetStateAction<number>>;
  activeSubscriptionId: string | undefined;
  filteredFeatures: FullFeatureType[];
  currentFeatureIndex: number;
}


export const FeaturesSlider = ({
  isVisible,
  setCurrentFeatureIndex,
  activeSubscriptionId,
  filteredFeatures,
  currentFeatureIndex,
}: Props) => {
  const [sliderRef] = useKeenSlider({
    loop: true,
    slides: { perView: 1, spacing: 10 },
    slideChanged(slider) {
      setCurrentFeatureIndex(slider.track.details.rel);
    },
  });

  if (!isVisible) return null;

  return (
    <>
      <div className={styles.sliderWrapper}>
        <div
          key={activeSubscriptionId}
          ref={sliderRef}
          className={`keen-slider ${styles.contentSelected}`}
        >
          {filteredFeatures.map((feature, index) => (
            <div
              key={index}
              className={`keen-slider__slide ${styles.featureSlide}`}
            >
              <FontAwesomeIcon
                icon={feature.icon}
                className={styles.featureIcon}
              />
              <h4>{feature.text}</h4>
              <p className={styles.featureDescription}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.dots}>
        {filteredFeatures.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${
              currentFeatureIndex === index ? styles.active : ""
            }`}
          />
        ))}
      </div>
    </>
  );
};
