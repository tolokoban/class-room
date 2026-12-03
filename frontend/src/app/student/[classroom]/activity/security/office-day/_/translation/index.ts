import { useTanslatorGeneric } from "@tolokoban/react-state";

import FR from "./translation.fr";

/** Translations of the fake OS and its apps (shared by all their components). */
export function useTranslation() {
  return useTanslatorGeneric(FR, {
    en: () => import("./translation.en"),
    de: () => import("./translation.de"),
    it: () => import("./translation.it"),
  });
}
