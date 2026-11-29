import {useEffect, useRef, useState} from 'react';
import {CasesSection} from './components/CasesSection';
import {CrimeaAndFaqSection} from './components/CrimeaAndFaqSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {LeadCaptureSection} from './components/LeadCaptureSection';
import {PrivacyModal} from './components/PrivacyModal';
import {ProcessAndProof} from './components/ProcessAndProof';
import {ProposalModal} from './components/ProposalModal';
import {ServiceComparisonSection} from './components/ServiceComparisonSection';
import {ServicesAndCalculator} from './components/ServicesAndCalculator';
import {WhyMWebSection} from './components/WhyMWebSection';
import type {AddonId, ServiceOption} from './data/studioData';
import {
  DEFAULT_CALCULATOR_STATE,
  loadCalculatorState,
  saveCalculatorState,
  type CalculatorState,
} from './utils/briefFormatter';
import {loadCopyMode, saveCopyMode, type CopyMode} from './utils/copyMode';
import {trackCalcInteraction} from './utils/metrica';

const DEV_MODE_STORAGE_KEY = 'mweb_dev_mode_v1';

export default function App() {
  const [calcState, setCalcState] = useState<CalculatorState>(() => loadCalculatorState());
  const [copyMode, setCopyMode] = useState<CopyMode>(() => loadCopyMode());
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [devModalOpen, setDevModalOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(DEV_MODE_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const contactInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    saveCalculatorState(calcState);
  }, [calcState]);

  useEffect(() => {
    saveCopyMode(copyMode);
  }, [copyMode]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(DEV_MODE_STORAGE_KEY, String(devModalOpen));
      } catch {
        // ignore
      }
    }
  }, [devModalOpen]);

  const scrollToSection = (sectionId: string, focusContactInput = false) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
    if (focusContactInput) {
      window.setTimeout(() => {
        contactInputRef.current?.focus({preventScroll: true});
      }, 450);
    }
  };

  const handleSelectPrimaryAndScroll = (primaryId: string) => {
    trackCalcInteraction();
    setCalcState((prev) => ({
      ...prev,
      primaryServiceId: primaryId,
      isPriceFrom: false,
    }));
    scrollToSection('calculator');
  };

  const handleSelectCase = (caseId: 'evgenika' | 'mweb-calc' | 'body-tuning' | 'studio-pulse') => {
    trackCalcInteraction();
    if (caseId === 'evgenika') {
      setCalcState({
        primaryServiceId: 'srv-landing',
        addonIds: ['domain-hosting-rf', 'basic-seo'],
        isPriceFrom: false,
      });
    } else if (caseId === 'mweb-calc') {
      setCalcState({
        primaryServiceId: 'srv-landing',
        addonIds: ['domain-hosting-rf', 'basic-seo'],
        isPriceFrom: false,
      });
    } else if (caseId === 'body-tuning') {
      setCalcState({
        primaryServiceId: 'srv-webapp-pwa',
        addonIds: ['webapp-maintenance'],
        isPriceFrom: true,
      });
    } else if (caseId === 'studio-pulse') {
      setCalcState({
        primaryServiceId: 'srv-webapp-dashboard',
        addonIds: ['webapp-retainer'],
        isPriceFrom: true,
      });
    }
    scrollToSection('calculator');
  };

  const handleSelectService = (service: ServiceOption) => {
    trackCalcInteraction();
    setCalcState((prev) => {
      if (service.kind === 'primary') {
        const nextAddons =
          service.alsoAddAddonId && !prev.addonIds.includes(service.alsoAddAddonId)
            ? [...prev.addonIds, service.alsoAddAddonId]
            : prev.addonIds;
        return {
          ...prev,
          primaryServiceId: service.id,
          addonIds: nextAddons,
          isPriceFrom: false,
        };
      }

      if (!service.addonId) {
        return prev;
      }

      const exists = prev.addonIds.includes(service.addonId);
      let nextAddons = exists
        ? prev.addonIds.filter((id) => id !== service.addonId)
        : [...prev.addonIds, service.addonId];

      if (!exists) {
        if (service.addonId === 'yandex-maps') {
          nextAddons = nextAddons.filter((id) => id !== 'geo-package');
        } else if (service.addonId === 'geo-package') {
          nextAddons = nextAddons.filter((id) => id !== 'yandex-maps');
        }
      }

      return {
        ...prev,
        addonIds: nextAddons,
      };
    });
  };

  const handleToggleAddon = (addonId: AddonId) => {
    trackCalcInteraction();
    setCalcState((prev) => {
      const exists = prev.addonIds.includes(addonId);
      let nextAddons = exists
        ? prev.addonIds.filter((id) => id !== addonId)
        : [...prev.addonIds, addonId];

      if (!exists) {
        if (addonId === 'yandex-maps') {
          nextAddons = nextAddons.filter((id) => id !== 'geo-package');
        } else if (addonId === 'geo-package') {
          nextAddons = nextAddons.filter((id) => id !== 'yandex-maps');
        }
      }

      return {
        ...prev,
        addonIds: nextAddons,
      };
    });
  };

  const handleResetCalculator = () => {
    setCalcState(DEFAULT_CALCULATOR_STATE);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-transparent text-[#0F172A] flex flex-col">
      <Header onRequestPrototype={() => scrollToSection('lead-form', true)} />

      <main className="flex-1">
        <HeroSection
          onRequestPrototype={() => scrollToSection('lead-form', true)}
          onJumpToCalculator={() => scrollToSection('calculator')}
        />

        <WhyMWebSection />

        <ServiceComparisonSection
          onSelectServiceAndScroll={handleSelectPrimaryAndScroll}
        />

        <ServicesAndCalculator
          calcState={calcState}
          onSelectService={handleSelectService}
          onToggleAddon={handleToggleAddon}
          onReset={handleResetCalculator}
          onProceedToLead={() => scrollToSection('lead-form', true)}
          copyMode={copyMode}
          onToggleCopyMode={setCopyMode}
        />

        <CasesSection onSelectCase={handleSelectCase} />

        <ProcessAndProof />

        <CrimeaAndFaqSection />

        <LeadCaptureSection calcState={calcState} nameInputRef={contactInputRef} />
      </main>

      <Footer
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onToggleDevMode={() => setDevModalOpen(true)}
      />

      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />

      <ProposalModal
        isOpen={devModalOpen}
        onClose={() => setDevModalOpen(false)}
        calcState={calcState}
        onUpdateCalcState={setCalcState}
      />
    </div>
  );
}
