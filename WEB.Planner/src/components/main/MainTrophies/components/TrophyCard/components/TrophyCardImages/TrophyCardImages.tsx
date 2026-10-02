import { Dispatch, SetStateAction, useState } from "react";
import styles from "./TrophyCardImages.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faPlus, faX } from "@fortawesome/free-solid-svg-icons";
import { PhotoSlot } from "@/types";
import { InitialValuesProps } from "../../useTrophyCardLogic";
import { ImageLightbox } from "@/components/ui/ImageLightbox/ImageLightbox";
import { convertHttpsToHttp } from "@/utils/convertHttpsToHttp";

interface Props {
  edit: boolean;
  photoSlots: PhotoSlot[];
  initialValues: InitialValuesProps;
  setInitialValues: Dispatch<SetStateAction<InitialValuesProps>>;
  handleRemovePhoto: (index: number) => void;
  inputIdPrefix: string;
}

export const TrophyCardImages = ({
  edit,
  photoSlots,
  setInitialValues,
  handleRemovePhoto,
  inputIdPrefix,
}: Props) => {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  return (
    <div className={styles.images}>
      {photoSlots.map((photo: PhotoSlot, index: number) => {
        const hasPhoto = Boolean(photo.url);

        return (
          <div
            key={index}
            className={`${styles.imageWrapper} ${
              edit && !hasPhoto ? styles.empty : ""
            }`}
            onClick={() => {
              if (edit && !hasPhoto) {
                document
                  .getElementById(`photo-input-${inputIdPrefix}-${index}`)
                  ?.click();
              }
            }}
          >
            {hasPhoto && (
              <img
                onClick={(e) =>
                  setActiveImage((e.target as HTMLImageElement).currentSrc)
                }
                src={convertHttpsToHttp(photo.url ?? undefined)}
                alt="trophy image"
              />
            )}

            {edit && !hasPhoto && (
              <FontAwesomeIcon className={styles.addIcon} icon={faPlus} />
            )}

            {edit && hasPhoto && (
              <>
                <button
                  className={styles.deleteImgBtn}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemovePhoto(index);
                  }}
                >
                  <FontAwesomeIcon icon={faX} />
                </button>

                <button className={styles.editOverlay}>
                  <FontAwesomeIcon icon={faEdit} />
                </button>
              </>
            )}

            {edit && (
              <input
                id={`photo-input-${inputIdPrefix}-${index}`}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;

                  setInitialValues((prev) => ({
                    ...prev,
                    newPhotos: [...prev.newPhotos, file],
                    photos: [
                      ...prev.photos,
                      {
                        id: null,
                        url: URL.createObjectURL(file),
                      },
                    ],
                  }));
                }}
              />
            )}
          </div>
        );
      })}
      <ImageLightbox src={activeImage} onClose={() => setActiveImage(null)} />
    </div>
  );
};
