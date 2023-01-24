import React from "react";
import AnchorLink from "react-anchor-link-smooth-scroll";
import { ESection } from "../../typing/enum/eSections";
import { convertSectionToText } from "../../utils/convertSectionToText";

type INavItemProps = {
  section: ESection;
  selectedSection: ESection;
  setSelectedSection: (section: ESection) => void;
};

export const NavItem: React.FC<INavItemProps> = ({
  section,
  selectedSection,
  setSelectedSection,
}) => {
  return (
    <AnchorLink
      className={`${
        selectedSection === section ? "text-primary-500" : ""
      } transition duration-300 hover:text-primary-300`}
      href={`#${section}`}
      onClick={() => setSelectedSection(section)}
    >
      {convertSectionToText(section)}
    </AnchorLink>
  );
};
