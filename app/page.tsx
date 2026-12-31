
import HomeHero from "@/components/HomeHero";
import HomeWelcome from "@/components/HomeWelcome";
import HomeAbout from "@/components/HomeAbout";
import HomeFacilities from "@/components/HomeFacilities";
import HomePhotos from "@/components/HomePhotos";
import HomeTestimonials from "@/components/HomeTestimonials";
import HomeFAQ from "@/components/HomeFAQ";
import HomeLeadership from "@/components/HomeLeadership";
export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeWelcome />
      <HomeAbout />
      <HomeLeadership />
      <HomeFacilities />
      <HomePhotos />
            <HomeTestimonials />
                  <HomeFAQ />
    </>
  );
}
