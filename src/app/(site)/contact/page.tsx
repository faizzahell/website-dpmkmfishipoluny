import Breadcrumb from "@/components/Common/Breadcrumb";
import Contact from "@/components/Contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "DPM KM FISHIPOL - Kontak",
  description: "Halaman Kontak DPM KM FISHIPOL UNY",
};

const ContactPage = () => {
  return (
    <>
      <Breadcrumb pageName="KONTAK DPM KM FISHIPOL" />

      <Contact />
    </>
  );
};

export default ContactPage;
