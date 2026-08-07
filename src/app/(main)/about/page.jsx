import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import MissionVision from "@/components/about/MissionVision";
import WhyChooseUs from "@/components/about/WhyChooseUs";
import TeamSection from "@/components/about/TeamSection";
import Achievements from "@/components/about/Achievements";
import HowItWorks from "@/components/about/HowItWorks";
import CTASection from "@/components/about/CTASection";


export default function AboutPage() {
    return (
        <div className="container mx-auto">
            <AboutHero />
            <OurStory />
            <MissionVision />
            <WhyChooseUs />
            <Achievements />
            <TeamSection />
            <HowItWorks />
            <CTASection />
       </div>
    );
}

