import { Dispatch, SetStateAction, useState } from "react";
import styles from "./EditAttributeModal.module.css";
import { DropdownMenu } from "@/components/ui/DropdownMenu/DropdownMenu";
import { LocationModal } from "@/components/ui/LocationModal/LocationModal";
import { EditProfileState } from "@/types";
import { AttributeType, DropdownType } from "@/constants/profileAttributes";
import { LanguagesModal } from "@/components/ui/LanguagesModal/LanguagesModal";
import { patchUserEditProfile } from "@/api/settings";
import { buildPatchPayload } from "@/utils/buildPatchPayload";
import toast from "react-hot-toast";
import {
  motion,
  useDragControls,
  useMotionValue,
  animate,
} from "framer-motion";

interface Props {
  initialValues: EditProfileState;
  setInitialValues: Dispatch<SetStateAction<EditProfileState | null>>;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
  attributes: AttributeType[];
  activeAttributeIndex: number;
  DROPDOWNS: Record<number, DropdownType<EditProfileState>>;
}

export const EditAttributeModal = ({
  initialValues,
  setInitialValues,
  setIsModalOpen,
  attributes,
  activeAttributeIndex,
  DROPDOWNS,
}: Props) => {
  const FIELDS_BY_INDEX: Record<
    number,
    { key: "height" | "phoneNumber"; label: string | null; placeholder: string }
  > = {
    0: { key: "height", label: "Centimeters", placeholder: "Height" },
    5: { key: "phoneNumber", label: null, placeholder: "Phone number" },
  };
  const field = FIELDS_BY_INDEX[activeAttributeIndex];
  const [isClosing, setIsClosing] = useState(false);
  const controls = useDragControls();
  const y = useMotionValue(0);
  const handleClose = () => {
    if (isClosing) return;

    setIsClosing(true);

    animate(y, window.innerHeight, {
      duration: 0.35,
      ease: [0.32, 0.72, 0, 1],
      onComplete: () => {
        setIsModalOpen(false);
      },
    });
  };

  return (
    <motion.div
      onClick={(e) => e.stopPropagation()}
      className={styles.modal}
      style={{ y }}
      drag="y"
      dragControls={controls}
      dragListener={false}
      dragConstraints={{ top: 0, bottom: window.innerHeight }}
      dragElastic={{
        top: 0,
        bottom: 0.5,
      }}
      onDragEnd={(_event, info) => {
        const shouldClose = info.offset.y > 20 || info.velocity.y > 600;

        if (shouldClose) {
          handleClose();
          return;
        }

        animate(y, 0, {
          type: "spring",
          stiffness: 400,
          damping: 35,
        });
      }}
    >
      <div
        className={styles.dragBar}
        onPointerDown={(e) => controls.start(e)}
      ></div>
      <button
        className={styles.closeBtn}
        onClick={async () => {
          try {
            await patchUserEditProfile(buildPatchPayload(initialValues));
            setIsModalOpen(false);
          } catch {
            toast.error("Failed to save changes. Please try again.");
          }
        }}
      >
        Done
      </button>
      <div className={styles.content}>
        <h2>{attributes[activeAttributeIndex].label}</h2>
        <p className={styles.description}>
          {attributes[activeAttributeIndex].text}
        </p>

        {field && (
          <div>
            <div>
              {field.label && <label>{field.label}</label>}
              <input
                className={styles.editAttributeInput}
                value={initialValues[field.key] ?? ""}
                onChange={(e) =>
                  setInitialValues((prev) => ({
                    ...(prev as EditProfileState),
                    [field.key]: e.target.value === "" ? null : e.target.value,
                  }))
                }
                type="text"
                placeholder={field.placeholder}
              />
            </div>
            <button
              onClick={() =>
                setInitialValues((prev) => ({
                  ...(prev as EditProfileState),
                  [field.key]: null,
                }))
              }
              className={styles.clearBtn}
            >
              Clear
            </button>
          </div>
        )}

        {[1, 2, 3].includes(activeAttributeIndex) && (
          <DropdownMenu
            DROPDOWNS={DROPDOWNS}
            initialValues={initialValues}
            setInitialValues={setInitialValues}
            activeAttributeIndex={activeAttributeIndex}
          />
        )}
        {activeAttributeIndex === 4 && (
          <LocationModal
            initialValues={initialValues}
            setInitialValues={setInitialValues}
          />
        )}
        {activeAttributeIndex === 6 && (
          <LanguagesModal
            initialValues={initialValues}
            setInitialValues={setInitialValues}
          />
        )}
      </div>
    </motion.div>
  );
};
