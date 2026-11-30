import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experiences } from "@/components/sections/experiences";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Portfolio } from "@/components/sections/portfolio";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { getSiteSettings } from "@/lib/appwrite/cms";

export default async function Home() {
  const settings = await getSiteSettings();

  return (
    <>
      <Hero title={settings?.site_name_fa ?? "Parsa Babaee"} />
      <Gallery />
      <About />
      <Portfolio />
      <Services />
      <Experiences />
      <Testimonials />
      <Contact />
    </>
  );
}