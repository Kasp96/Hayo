import { EditProfileState } from "@/types";
import {
  faDumbbell,
  faPersonHalfDress,
  faLocationDot,
  faChildReaching,
  faRulerVertical,
  faPhone,
  IconDefinition,
  faLanguage,
} from "@fortawesome/free-solid-svg-icons";

interface SelectOption {
  value: number;
  label: string;
}

export interface DropdownType<T> {
  field: keyof T;
  placeholder: string;
  options: SelectOption[];
}

export interface AttributeType {
  id: number;
  icon: IconDefinition;
  label: string;
  text: string;
  value: number | string | string[];
}

interface ProfileData {
  height: number | string | null;
  gender: number | null;
  handedness: number | null;
  trainingFrequency: number | null;
  city?: string;
  cityName?: string;
  phoneNumber: string | null;
  languageCodes: string[];
}

interface ProfileAttributesResult {
  DROPDOWNS: Record<number, DropdownType<EditProfileState>>;
  attributes: AttributeType[];
}

export const HANDEDNESS_LABELS: Record<number, string> = {
  0: "Left-handed",
  1: "Right-handed",
};
export const FREQUENCY_LABELS: Record<number, string> = {
  0: "Often",
  1: "Rarely",
  2: "Occasionally",
  3: "Never",
};

export const PROFILE_ATTRIBUTES = (
  initialValues: ProfileData,
): ProfileAttributesResult => {
  const DROPDOWNS: Record<number, DropdownType<EditProfileState>> = {
    1: {
      field: "gender",
      placeholder: "Gender",
      options: [
        { value: 0, label: "Man" },
        { value: 1, label: "Woman" },
        { value: 2, label: "LGBTQ+" },
      ],
    },
    2: {
      field: "handedness",
      placeholder: "Handedness",
      options: [
        { value: 0, label: "Left-handed" },
        { value: 1, label: "Right-handed" },
      ],
    },
    3: {
      field: "trainingFrequency",
      placeholder: "Training frequency",
      options: [
        { value: 0, label: "Often" },
        { value: 1, label: "Rarely" },
        { value: 2, label: "Occasionally" },
        { value: 3, label: "Never" },
      ],
    },
  };

  const labelFor = (id: number): string =>
    DROPDOWNS[id]?.options.find(
      (o) =>
        o.value === initialValues[DROPDOWNS[id].field as keyof ProfileData],
    )?.label ?? "-";

  const attributes: AttributeType[] = [
    {
      id: 0,
      icon: faRulerVertical,
      label: "Height (cm)",
      text: "Here is where you can add your height to your profile.",
      value: initialValues.height ?? "-",
    },
    {
      id: 1,
      icon: faPersonHalfDress,
      label: "Gender",
      text: "Here is where you can select or update your gender information.",
      value: labelFor(1),
    },
    {
      id: 2,
      icon: faChildReaching,
      label: "Handedness",
      text: "Here is where you can choose whether you are left- or right-handed.",
      value: labelFor(2),
    },
    {
      id: 3,
      icon: faDumbbell,
      label: "Training frequency",
      text: "Here is where you can choose how often you train each week.",
      value: labelFor(3),
    },
    {
      id: 4,
      icon: faLocationDot,
      label: "Location",
      text: "Here is where you can set your current location.",
      value: initialValues.cityName ?? initialValues.city ?? "-",
    },

    {
      id: 5,
      icon: faPhone,
      label: "Phone Number",
      text: "Here is where you can add your phone number to your profile.",
      value: initialValues.phoneNumber ?? "-",
    },
    {
      id: 6,
      icon: faLanguage,
      label: "Languages",
      text: "Here is where you can add languages you speak",
      value: initialValues.languageCodes ?? "-",
    },
  ];

  return { attributes, DROPDOWNS };
};
