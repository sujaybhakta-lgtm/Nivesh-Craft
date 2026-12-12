import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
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

      {/* Quiet floating WhatsApp shortcut */}
      <a
        href="https://wa.me/919903527808?text=Hello%20NiveshCraft%2C%20I%20would%20like%20to%20connect%20regarding%20SIP%2C%20SWP%20%26%20STP%20mutual%20fund%20investing."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Connect with us on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-full shadow-lg transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span className="whitespace-nowrap">Connect Us</span>
      </a>
    </div>
  );
}
