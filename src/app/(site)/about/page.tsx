import About from "@/components/About";
import Breadcrumb from "@/components/Common/Breadcrumb";
import Team from "@/components/Team";
import Logo from "@/components/Logo";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "DPM KM FISHIPOL - Profil",
  description: "Halaman Profil DPM KM FISHIPOL UNY",
};

const AboutPage = () => {
  return (
    <main>
      <Breadcrumb pageName="PROFIL DPM KM FISHIPOL" />
      <About />
      <Team />
      <Logo />
    </main>
  );
};

export default AboutPage;
