import styles from "./ProfilePhotos.module.css";
import { EditProfileState } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faX } from "@fortawesome/free-solid-svg-icons";
import { convertHttpsToHttp } from "@/utils/convertHttpsToHttp";

interface Props {
  initialValues: EditProfileState;
  handleRemovePhoto: (index: number) => void;
  handleAddOrReplacePhoto: (
    index: number,
    file: File,
    MAX_PHOTOS: number,
  ) => void;
}

export const ProfilePhotos = ({
  initialValues,
  handleRemovePhoto,
  handleAddOrReplacePhoto,
}: Props) => {
  const MAX_PHOTOS = 6;

  const photos = initialValues.photos.slice(0, MAX_PHOTOS);

  const photoSlots = [
    ...photos,
    ...Array(MAX_PHOTOS - photos.length).fill({ id: null, url: null }),
  ];

  return (
    <div className={styles.photosSection}>
      <h3>Photos</h3>
      <p>Add up to {MAX_PHOTOS} photos — the first one is your main picture.</p>
      <div className={styles.photos}>
        {photoSlots.map((photo, index) => {
          const hasPhoto = Boolean(photo?.url);

          return (
            <div
              key={index}
              className={`${styles.photo} ${hasPhoto ? styles.hasPhoto : ""}`}
              onClick={() => {
                document.getElementById(`photo-input-${index}`)?.click();
              }}
            >
              {index === 0 && <div className={styles.mainBadge}>Main</div>}
              {hasPhoto && <img src={convertHttpsToHttp(photo.url)} alt="" />}

              {!hasPhoto && (
                <FontAwesomeIcon className={styles.addIcon} icon={faPlus} />
              )}

              {hasPhoto && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemovePhoto(index);
                  }}
                >
                  <FontAwesomeIcon icon={faX} />
                </button>
              )}

              <input
                id={`photo-input-${index}`}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  handleAddOrReplacePhoto(index, file, MAX_PHOTOS);
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
