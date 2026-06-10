import * as React from "react";
import Head from "next/head";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import Hero from "@/components/ui/Home2/Hero";
import ContentMedia from "@/components/ui/Home2/ContentMedia";
import Partnerships from "@/components/ui/Home2/Partnerships";
import SupportServices from "@/components/ui/Home2/SupportServices";
import EventsBand from "@/components/ui/Home2/EventsBand";
import Faq from "@/components/ui/Home2/Faq";

/**
 * /home2 — a faithful, responsive build of the GACORE Homepage design
 * (Figma frame 418:6503), composed from the Home2 section components.
 */
export default function Home2() {
  return (
    <>
      <Head>
        <title>Georgia CORE — Your trusted path to cancer care in Georgia</title>
        <meta
          name="description"
          content="Georgia CORE brings together researchers, healthcare leaders, advocates, and communities to improve cancer outcomes through research, education, and advocacy."
        />
      </Head>
      <Header />
      <main>
        <Hero />
        <ContentMedia
          titleLead="Explore cancer"
          titleEmphasis="resources."
          body="Access trusted information, support services, educational materials, and community programs designed to help individuals and families navigate the cancer journey. Find resources available throughout Georgia and beyond."
          ctaLabel="Search resources"
          imageSrc="/home2/explore-resources.jpg"
          imageAlt="A caregiver supporting a patient"
        />
        <ContentMedia
          titleLead="Find a cancer center"
          titleEmphasis="near you."
          body="Use our Cancer Center Directory to locate accredited cancer programs, research institutions, and treatment centers throughout the state. Search by location to find care and support close to home."
          ctaLabel="Search cancer centers"
          imageSrc="/home2/find-center.png"
          imageAlt="A modern cancer treatment center"
          reverse
        />
        <Partnerships />
        <SupportServices />
        <EventsBand />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
