import Footer from "@/components/footer"
import AboutSection from "@/components/home/aboutSection"
import ContactSection from "@/components/home/contactSection"
import HeroSection from "@/components/home/heroSection"
import ProjectsSection from "@/components/home/projectsSection"

export default function Home() {
  return (
    <main className="w-full flex flex-col justify-center items-center gap-[160px] md:gap-[200px] pb-[160px] md:pb-[180px]">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
