/* eslint-disable @next/next/no-img-element */
import { motion } from "framer-motion";
import React from "react";
import { ClassType } from "../../../typing";
import { classes } from "../../../typing/constants/classes";
import { ESection } from "../../../typing/enum/eSections";
import { HeadingText } from "../../Text/HeadingText";
import Class from "./Class";

interface IOurClassesProps {
  setSelectedSection: (section: ESection) => void;
}

export const OurClasses: React.FC<IOurClassesProps> = ({
  setSelectedSection,
}) => {
  return (
    <section id={ESection.OUR_CLASSES} className="w-full bg-primary-100 py-20 ">
      <motion.div
        onViewportEnter={() => setSelectedSection(ESection.OUR_CLASSES)}
      >
        <motion.div
          className="mx-auto w-5/6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          variants={{
            hidden: { opacity: 0, x: -50 },
            visible: { opacity: 1, x: 0 },
          }}
        >
          <div className="md:w-3/5">
            <HeadingText>OUR CLASSES</HeadingText>
            <p className="py-5">
              Fringilla a sed at suspendisse ut enim volutpat. Rhoncus vel est
              tellus quam porttitor. Mauris velit euismod elementum arcu neque
              facilisi. Amet semper tortor facilisis metus nibh. Rhoncus sit
              enim mattis odio in risus nunc.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 h-[353px] w-full overflow-x-auto overflow-y-hidden">
          <ul className="w-[2800px] whitespace-nowrap">
            {classes.map((item: ClassType, index) => (
              <Class
                key={`${item.name}-${index}`}
                name={item.name}
                description={item.description}
                image={item.image}
              />
            ))}
          </ul>
        </div>
      </motion.div>
      <div></div>
    </section>
  );
};
