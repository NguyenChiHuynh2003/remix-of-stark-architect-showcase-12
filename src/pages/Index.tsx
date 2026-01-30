import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CoursesSection from "@/components/CoursesSection";
import FacilitiesSection from "@/components/FacilitiesSection";
import RegistrationSection from "@/components/RegistrationSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import FloatingContacts from "@/components/FloatingContacts";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <CoursesSection />
        <FacilitiesSection />
        <RegistrationSection />
        <AboutSection />
      </main>
      <Footer />
      <FloatingContacts />
    </div>
  );
};

export default Index;
