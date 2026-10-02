import styles from "./NotificationsBadge.module.css";

interface Props {
  count: number;
}

export const NotificationsBadge = ({ count }: Props) => {
  return (
    <>
      {count > 0 ? (
        <div className={styles.badge}>
          <span data-testid="count">{count > 99 ? "99+" : count}</span>
        </div>
      ) : (
        ""
      )}
    </>
  );
};
