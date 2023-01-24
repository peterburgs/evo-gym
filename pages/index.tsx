import Head from "next/head";
import { useEffect, useState } from "react";
import { Footer } from "../src/components/Footer/Footer";
import { Benefits } from "../src/components/LandingPage/Benefits/Benefits";
import { ContactUs } from "../src/components/LandingPage/ContactUs/ContactUs";
import { Home } from "../src/components/LandingPage/Home/Home";
import { OurClasses } from "../src/components/LandingPage/OurClasses/OurClasses";
import { Navbar } from "../src/components/Navbar/Navbar";
import { ESection } from "../src/typing/enum/eSections";

const HomePage = () => {
  const [selectedSection, setSelectedSection] = useState<ESection>(
    ESection.HOME
  );
  const [isTopOfPage, setIsTopOfPage] = useState<boolean>(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY === 0) {
        setIsTopOfPage(true);
        setSelectedSection(ESection.HOME);
      }
      if (window.scrollY !== 0) setIsTopOfPage(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="app bg-gray-20">
      <Head>
        <title>Evo Gym</title>
      </Head>
      <Navbar
        isTopOfPage={isTopOfPage}
        selectedSection={selectedSection}
        setSelectedSection={setSelectedSection}
      />
      <Home setSelectedSection={setSelectedSection} />
      <Benefits setSelectedSection={setSelectedSection} />
      <OurClasses setSelectedSection={setSelectedSection} />
      <ContactUs setSelectedSection={setSelectedSection} />
      <Footer />
    </div>
  );
};

export default HomePage;
