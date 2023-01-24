import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import React, { useState } from "react";
import useMediaQuery from "../../hooks/useMediaQuery";
import { ESection } from "../../typing/enum/eSections";
import { ActionButton } from "../Button/ActionButton";
import { NavItem } from "./NavItem";

interface INavbarProps {
  isTopOfPage: boolean;
  selectedSection: ESection;
  setSelectedSection: (section: ESection) => void;
}

export const Navbar: React.FC<INavbarProps> = ({
  isTopOfPage,
  selectedSection,
  setSelectedSection,
}) => {
  const flexBetween = "flex items-center justify-between";
  const [isMenuToggled, setIsMenuToggled] = useState<boolean>(false);
  const isAboveMediumScreens = useMediaQuery("(min-width: 1060px)");
  const navbarBackground = isTopOfPage ? "" : "bg-primary-100 drop-shadow";

  return (
    <nav>
      <div
        className={`${navbarBackground} ${flexBetween} fixed top-0 z-30 w-full py-6 transition duration-300 ease-in-out`}
      >
        <div className={`${flexBetween} mx-auto w-5/6`}>
          <div className={`${flexBetween} w-full gap-16`}>
            {/* LEFT SIDE */}
            <Image
              alt={"Logo"}
              src={"/Logo.png"}
              width={120}
              height={10}
              quality={1}
              style={{
                objectFit: "contain",
              }}
            />
            {/* RIGHT SIDE */}
            {isAboveMediumScreens ? (
              <div className={`${flexBetween} w-full`}>
                <div className={`${flexBetween} gap-8 text-sm`}>
                  <NavItem
                    section={ESection.HOME}
                    selectedSection={selectedSection}
                    setSelectedSection={setSelectedSection}
                  />
                  <NavItem
                    section={ESection.BENEFITS}
                    selectedSection={selectedSection}
                    setSelectedSection={setSelectedSection}
                  />
                  <NavItem
                    section={ESection.OUR_CLASSES}
                    selectedSection={selectedSection}
                    setSelectedSection={setSelectedSection}
                  />
                  <NavItem
                    section={ESection.CONTACT_US}
                    selectedSection={selectedSection}
                    setSelectedSection={setSelectedSection}
                  />
                </div>
                <ActionButton setSelectedSection={setSelectedSection}>
                  Become a Member
                </ActionButton>
              </div>
            ) : (
              <button
                className="rounded-full bg-secondary-500 p-2"
                onClick={() => setIsMenuToggled(!isMenuToggled)}
              >
                <Bars3Icon className="h-6 w-6 text-white" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE MENU MODAL */}
      {!isAboveMediumScreens && isMenuToggled && (
        <div className="fixed right-0 bottom-0 z-40 h-full w-[300px] bg-primary-100 drop-shadow-xl">
          {/* CLOSE ICON */}
          <div className="flex justify-end p-12">
            <button onClick={() => setIsMenuToggled(!isMenuToggled)}>
              <XMarkIcon className="h-6 w-6 text-gray-400" />
            </button>
          </div>

          {/* MENU ITEMS */}
          <div className="ml-[33%] flex flex-col gap-10 text-2xl">
            <NavItem
              section={ESection.HOME}
              selectedSection={selectedSection}
              setSelectedSection={setSelectedSection}
            />
            <NavItem
              section={ESection.BENEFITS}
              selectedSection={selectedSection}
              setSelectedSection={setSelectedSection}
            />
            <NavItem
              section={ESection.OUR_CLASSES}
              selectedSection={selectedSection}
              setSelectedSection={setSelectedSection}
            />
            <NavItem
              section={ESection.CONTACT_US}
              selectedSection={selectedSection}
              setSelectedSection={setSelectedSection}
            />
          </div>
        </div>
      )}
    </nav>
  );
};
