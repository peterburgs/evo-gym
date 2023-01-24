import { ESection } from "../typing/enum/eSections";

export const convertSectionToText = (section: ESection): string => {
  switch (section) {
    case ESection.BENEFITS:
      return "Benefits";
    case ESection.CONTACT_US:
      return "Contact Us";
    case ESection.HOME:
      return "Home";
    case ESection.OUR_CLASSES:
      return "Our Classes";
  }
};
