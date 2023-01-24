import React, { ReactNode } from "react";
import AnchorLink from "react-anchor-link-smooth-scroll";
import { ESection } from "../../typing/enum/eSections";

interface IActionButtonProps {
  children: ReactNode;
  setSelectedSection: (section: ESection) => void;
}

export const ActionButton: React.FC<IActionButtonProps> = ({
  children,
  setSelectedSection,
}) => {
  return (
    <AnchorLink
      className="rounded-md bg-secondary-500 px-10 py-2 hover:bg-primary-500 hover:text-white"
      onClick={() => setSelectedSection(ESection.CONTACT_US)}
      href={`#${ESection.CONTACT_US}`}
    >
      {children}
    </AnchorLink>
  );
};
