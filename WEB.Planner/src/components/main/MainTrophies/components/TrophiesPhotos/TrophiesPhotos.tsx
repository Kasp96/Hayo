import { useEffect, useState } from "react";
import styles from "./TrophiesPhotos.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faX } from "@fortawesome/free-solid-svg-icons";

interface Props {
  files: (File | null)[];
  setFile: (index: number, file: File | null) => void;
}

export const TrophiesPhotos = ({ files, setFile }: Props) => {
  const [imgSrcs, setImgSrcs] = useState<(string | null)[]>([]);

  useEffect(() => {
    const urls = files.map((file) => (file ? URL.createObjectURL(file) : null));
    setImgSrcs(urls);

    return () => {
      urls.forEach((url) => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, [files]);

  return (
    <div className={styles.photos}>
      {files.map((file: File | null, index: number) => {
        const imgSrc = imgSrcs[index] ?? null;
        return (
          <div
            key={index}
            className={`${styles.photo} ${file ? styles.hasPhoto : ""}`}
          >
            <input
              type="file"
              onChange={(e) => setFile(index, e.target.files?.[0] ?? null)}
            />
            {!imgSrc && (
              <FontAwesomeIcon className={styles.addIcon} icon={faPlus} />
            )}
            {imgSrc && <img src={imgSrc} alt="" />}
            {imgSrc && (
              <button onClick={() => setFile(index, null)}>
                <FontAwesomeIcon icon={faX} />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};
