import styles from "./DeleteRuleConfirmModal.module.css";

interface Props {
  eventLabel: string;
  bookingsCount: number ;
  onConfirm: () => void;
  onCancel: () => void;
}

export const DeleteRuleConfirmModal = ({
  eventLabel,
  bookingsCount,
  onConfirm,
  onCancel,
}: Props) => {
  return (
    <div className={styles.overlay} onClick={onCancel}>
      <div className={styles.card} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.title}>Delete availability</h2>
        <p className={styles.description}>
          Are you sure you want to delete{" "}
          <span className={styles.eventLabel}>{eventLabel}</span> ? This can't
          be undone.
        </p>

        {bookingsCount > 0 ? (
          <p className={styles.warning}>
            {bookingsCount === 1
              ? "1 booking is tied to this availability and will be affected."
              : `${bookingsCount} bookings are tied to this availability and will be affected.`}
          </p>
        ) : null}
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className={styles.deleteButton}
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
