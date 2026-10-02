export const SESSION_LENGTH_OPTIONS = [15, 30, 45, 60, 90, 120].map(
  (minutes) => ({
    value: minutes,
    label: `${minutes} min`,
  }),
);

export const MIN_NOTICE_OPTIONS = [
  { label: "1h", value: 1 },
  { label: "2h", value: 2 },
  { label: "4h", value: 4 },
  { label: "12h", value: 12 },
  { label: "24h", value: 24 },
  { label: "48h", value: 48 },
];
