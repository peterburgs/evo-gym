import { motion } from "framer-motion";
import React from "react";
import AnchorLink from "react-anchor-link-smooth-scroll";
import { ESection } from "../../../typing/enum/eSections";

const childVariant = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

type IBenefitItemProps = {
  icon: JSX.Element;
  title: string;
  description: string;
  setSelectedSection: (section: ESection) => void;
};

export const BenefitItem: React.FC<IBenefitItemProps> = ({
  icon,
  title,
  description,
  setSelectedSection,
}) => {
  return (
    <motion.div
      variants={childVariant}
      className="mt-5 rounded-md border-2 border-gray-100 px-5 py-16 text-center"
    >
      <div className="mb-4 flex justify-center">
        <div className="rounded-full border-2 border-gray-100 bg-primary-100 p-4">
          {icon}
        </div>
      </div>

      <h4 className="font-bold">{title}</h4>
      <p className="my-3">{description}</p>
      <AnchorLink
        className="text-sm font-bold text-primary-500 underline hover:text-secondary-500"
        onClick={() => setSelectedSection(ESection.CONTACT_US)}
        href={`#${ESection.CONTACT_US}`}
      >
        <p>Learn More</p>
      </AnchorLink>
    </motion.div>
  );
};
