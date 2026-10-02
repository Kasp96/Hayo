import {
  faCalendar,
  faFaceSmileBeam,
  faRectangleAd,
  faSuitcaseRolling,
  faCakeCandles,
  IconDefinition,
} from "@fortawesome/free-solid-svg-icons";

interface FeatureType {
  label: string;
  free: boolean;
  premium: boolean;
}

export interface FullFeatureType {
  text: string;
  description: string;
  icon: IconDefinition;
  availableIn: string[];
}

interface CardType {
  months: number;
  type: "one-time" | "subscription";
  label: string;
  oldPrice: number;
  newPrice: number;
  hint: string;
}

export const FEATURES: FeatureType[] = [
  { label: "Remove ads", free: false, premium: true },
  { label: "Travel mode", free: false, premium: true },
];

export const FULLFEATURES: FullFeatureType[] = [
  {
    text: "No ads in the entire app",
    description: "Enjoy a clean experience without annoying advertisements.",
    icon: faRectangleAd,
    availableIn: [
      "01a068f5-dcef-7caf-8817-61836b0ac544",
      "01a068f6-6c63-7953-b47d-e5bde9c07f37",
    ],
  },
  {
    text: "Access to a fully functional calendar",
    description: "Plan your days effortlessly with full calendar access.",
    icon: faCalendar,
    availableIn: [
      "01a068f5-dcef-7caf-8817-61836b0ac544",
      "01a068f6-6c63-7953-b47d-e5bde9c07f37",
    ],
  },
  {
    text: "Access to Travel Mode",
    description: "Switch to travel mode and manage your trips with ease.",
    icon: faSuitcaseRolling,
    availableIn: [
      "01a068f5-dcef-7caf-8817-61836b0ac544",
      "01a068f6-6c63-7953-b47d-e5bde9c07f37",
    ],
  },
  {
    text: "Access to more primary tags",
    description: "Organize your content better with additional primary tags.",
    icon: faFaceSmileBeam,
    availableIn: [
      "01a068f5-dcef-7caf-8817-61836b0ac544",
      "01a068f6-6c63-7953-b47d-e5bde9c07f37",
    ],
  },
  {
    text: "Exclusive Platinum feature",
    description:
      "Unlock a powerful premium-only feature available for Platinum users.",
    icon: faCakeCandles,
    availableIn: ["01a068f6-6c63-7953-b47d-e5bde9c07f37"],
  },
];
export const CARDS: CardType[] = [
  {
    months: 1,
    type: "one-time",
    label: "One-time",
    oldPrice: 35.99,
    newPrice: 20.0,
    hint: "Popular",
  },
  {
    months: 1,
    type: "subscription",
    label: "Monthly",
    oldPrice: 35.99,
    newPrice: 20.0,
    hint: "Best value",
  },
];
