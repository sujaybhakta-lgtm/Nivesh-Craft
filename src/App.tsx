import { useState } from 'react';
import { PlanKey } from './data/wealthData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MutualFundGuide } from './components/MutualFundGuide';
import { SipSwpStpSection } from './components/SipSwpStpSection';
import { InteractiveCalculators } from './components/InteractiveCalculators';
import { ReturnsAndPortfolios } from './components/ReturnsAndPortfolios';
import { WhatsAppConnectSection } from './components/WhatsAppConnectSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeCalculator, setActiveCalculator] = useState<PlanKey>('SIP');
  const [selectedConsultPlan, setSelectedConsultPlan] = useState<PlanKey | 'ALL'>('SIP');
  const [planSummary, setPlanSummary] = useState('');

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSimulatePlan = (plan: PlanKey) => {
    setActiveCalculator(plan);
    scrollToElement('calculators');
  };

  const handleSendPlanToWhatsApp = (plan: PlanKey, summary: string) => {
    setSelectedConsultPlan(plan);
    setPlanSummary(summary);
    scrollToElement('whatsapp-connect');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onConnectClick={() => scrollToElement('whatsapp-connect')} />

      <main className="flex-1">
        <HeroSection
          onConnectClick={() => scrollToElement('whatsapp-connect')}
          onExploreCalculators={() => scrollToElement('calculators')}
        />

        <MutualFundGuide />

        <SipSwpStpSection onSimulatePlan={handleSimulatePlan} />

        <InteractiveCalculators
          activeTab={activeCalculator}
          onTabChange={setActiveCalculator}
          onSendPlanToWhatsApp={handleSendPlanToWhatsApp}
        />

        <ReturnsAndPortfolios />

        <WhatsAppConnectSection
          preselectedPlan={selectedConsultPlan}
          prefilledSummary={planSummary}
        />
      </main>

      <Footer />
    </div>
  );
}
