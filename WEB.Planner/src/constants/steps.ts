import { ComponentType } from "react";
import { WelcomeStep } from "../components/profileSetup/WelcomeStep/WelcomeStep";
import { PersonalInfoStep } from "../components/profileSetup/PersonalInfoStep/PersonalInfoStep";
import { LocationStep } from "../components/profileSetup/LocationStep/LocationStep";
import { PicturesStep } from "../components/profileSetup/PicturesStep/PicturesStep";
import { TagsStep } from "../components/profileSetup/TagsStep/TagsStep";

interface StepsType {
  component: ComponentType<any>;
}

export const STEPS: StepsType[] = [
  {
    component: WelcomeStep,
  },
  {
    component: PersonalInfoStep,
  },
  {
    component: LocationStep,
  },
  {
    component: PicturesStep,
  },
  {
    component: TagsStep,
  },
];
