import React from 'react';
import Navbar from '../component/Navbar';
import HeroConsultationSection from '../component/HeroConsultationSection';
import HireDigitalMarketingConsultant from '../component/HireDigitalMarketingConsultant';
import MediaMentions from '../component/MediaMentions';
import GrowSmarterDigitalMarketing from '../component/GrowSmarterDigitalMarketing';
import GrowthPartner from '../component/GrowthPartner';
import GrowthServices from '../component/GrowthServices';
import ProudMilestones from '../component/ProudMilestones';
import WhatWeAreBuilding from '../component/WhatWeAreBuilding';
import WatchLearnScale from '../component/WatchLearnScale';
import StrategyThatWorks from '../component/StrategyThatWorks';
import WordsFromClients from '../component/WordsFromClients';
import QuickAnswers from '../component/QuickAnswers';
import DigitalMarketingEssentials from '../component/DigitalMarketingEssentials';
import InsightsIdeasSection from '../component/InsightsIdeasSection';
import ContactCTASection from '../component/ContactCTASection';
import PremiumFooter from '../component/PremiumFooter';


const Home = () => {
  return (
    <>
      <Navbar />
        <HeroConsultationSection />
        <HireDigitalMarketingConsultant />
        <MediaMentions />
        <GrowthPartner />
        <DigitalMarketingEssentials />

        <GrowthServices />
        <ProudMilestones />
        <GrowSmarterDigitalMarketing />
        <WhatWeAreBuilding />
        <WatchLearnScale />
        <StrategyThatWorks />
        <WordsFromClients />
        <QuickAnswers />
        <InsightsIdeasSection />
        <ContactCTASection />
        <PremiumFooter />
        
    </>
  );
};

export default Home;