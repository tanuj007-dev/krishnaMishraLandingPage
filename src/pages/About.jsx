import React from 'react';
import Navbar from '../component/Navbar';
import AboutHeroSection from '../component/AboutHeroSection';
import IntroWelcomeSection from '../component/IntroWelcomeSection';
import MissionStatsSection from '../component/MissionStatsSection';
import ProcessTimelineSection from '../component/ProcessTimelineSection';
import CTABannerSection from '../component/CTABannerSection';
import WhyChooseUsSection from '../component/WhyChooseUsSection';






import PremiumFooter from '../component/PremiumFooter';


const About = () => {
  return (
    <> 
        <Navbar />  
        <AboutHeroSection />
        <IntroWelcomeSection />
        <MissionStatsSection />
        <ProcessTimelineSection />
        <CTABannerSection />
        <WhyChooseUsSection />
        <PremiumFooter />


    </>
    );
};

export default About;