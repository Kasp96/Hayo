import { ComponentType } from "react";
import { faCalendar, IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { MainDiscover } from "../components/main/MainDiscover/MainDiscover";
import { MainProfile } from "../components/main/MainProfile/MainProfile";
import { MainChats } from "../components/main/MainChats/MainChats";
import { MainTrophies } from "../components/main/MainTrophies/MainTrophies";
import { MainCalendar } from "@/components/main/MainCalendar/MainCalendar";
import {
  faComment,
  faPerson,
  faMagnifyingGlass,
  faTrophy,
} from "@fortawesome/free-solid-svg-icons";

interface SectionItem {
  section: ComponentType<any>;
}

export const MAIN_SECTIONS: SectionItem[] = [
  { section: MainDiscover },
  { section: MainChats },
  { section: MainProfile },
  { section: MainTrophies },
  { section: MainCalendar },
];
export const ICONS: IconDefinition[] = [
  faMagnifyingGlass,
  faComment,
  faPerson,
  faTrophy,
  faCalendar
];

export const VIEWS = {
  MAIN: "MAIN",
  SINGLE_CHAT: "SINGLE_CHAT",
  EDIT_USER: "EDIT_USER",
  APP_SETTINGS: "APP_SETTINGS",
  ADD_TROPHY: "ADD_TROPHY",
  EDIT_TAGS: "EDIT_TAGS",
} as const;
