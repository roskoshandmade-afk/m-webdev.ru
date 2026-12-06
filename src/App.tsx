import {lazy, Suspense, useCallback, useEffect, useRef, useState} from 'react';
import {CasesSection} from './components/CasesSection';
import {CrimeaAndFaqSection} from './components/CrimeaAndFaqSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {LeadCaptureSection} from './components/LeadCaptureSection';
import {ProcessAndProof} from './components/ProcessAndProof';
import {ServiceComparisonSection} from './components/ServiceComparisonSection';
import {ServicesAndCalculator} from './components/ServicesAndCalculator';
import {WhyMWebSection} from './components/WhyMWebSection';
import type {AddonId, ServiceCategoryId, ServiceOption} from './data/studioData';
import {
  DEFAULT_BRIEF_DRAFT,
  DEFAULT_CALCULATOR_STATE,
  loadActiveTab,
  loadBriefDraft,
  loadCalculatorState,
  saveActiveTab,
  saveBriefDraft,
  saveCalculatorState,
  type BriefDraft,
  type CalculatorState,
} from './utils/briefFormatter';
import {loadCopyMode, saveCopyMode, type CopyMode} from './utils/copyMode';

const PrivacyModal = lazy(() =>
  import('./components/PrivacyModal').then((m) => ({default: m.PrivacyModal}))
);
const ProposalModal = lazy(() =>
  import('./components/ProposalModal').then((m) => ({default: m.ProposalModal}))
);

const APPLIED_ROUTE_SESSION_KEY = 'mweb_applied_route_v1';

const SERVICE_ALIAS_MAP: Record<string, {tab: ServiceCategoryId; serviceId?: string}> = {
  prices: {tab: 'sites'},
  price: {tab: 'sites'},
  sites: {tab: 'sites'},
  visitka: {tab: 'sites', serviceId: 'srv-visitka'},
  quiz: {tab: 'sites', serviceId: 'srv-quiz'},
  landing: {tab: 'sites', serviceId: 'srv-landing'},
  onepage: {tab: 'sites', serviceId: 'srv-onepage'},
  turnkey: {tab: 'sites', serviceId: 'srv-turnkey'},
  corporate: {tab: 'sites', serviceId: 'srv-corporate'},
  shop: {tab: 'sites', serviceId: 'srv-shop'},
  webapps: {tab: 'webapps'},
  webapp: {tab: 'webapps', serviceId: 'srv-webapp-pwa'},
  dashboard: {tab: 'webapps', serviceId: 'srv-webapp-dashboard'},
  design: {tab: 'design-dev'},
  'design-dev': {tab: 'design-dev'},
  bots: {tab: 'bots'},
  tgbot: {tab: 'bots', serviceId: 'srv-tgbot'},
  maxbot: {tab: 'bots', serviceId: 'srv-maxbot'},
  avitobot: {tab: 'bots', serviceId: 'srv-avitobot'},
  marketing: {tab: 'marketing-seo'},
  'marketing-seo': {tab: 'marketing-seo'},
};

export default function App() {
  const [calcState, setCalcState] = useState<CalculatorState>(() => loadCalculatorState());
  const [briefDraft, setBriefDraft] = useState<BriefDraft>(() => loadBriefDraft());
  const [activeTab, setActiveTab] = useState<ServiceCategoryId>(() => loadActiveTab());
  const [copyMode, setCopyMode] = useState<CopyMode>(() => loadCopyMode());
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [devModalOpen, setDevModalOpen] = useState(false);

  const contactInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    saveCalculatorState(calcState);
  }, [calcState]);

  useEffect(() => {
    saveBriefDraft(briefDraft);
  }, [briefDraft]);

  useEffect(() => {
    saveActiveTab(activeTab);
  }, [activeTab]);

  useEffect(() => {
    saveCopyMode(copyMode);
  }, [copyMode]);

  const scrollToSection = useCallback((sectionId: string, focusContactInput = false) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
    if (focusContactInput) {
      window.setTimeout(() => {
        contactInputRef.current?.focus({preventScroll: true});
      }, 450);
    }
  }, []);

  // Route RSYA URL hashes & query params without overwriting saved localStorage on page reload
  useEffect(() => {
    const applyRouteIntent = (isInitialLoad: boolean) => {
      if (typeof window === 'undefined') return;
      const params = new URLSearchParams(window.location.search);
      const rawTab = (params.get('tab') || '').toLowerCase().trim();
      const rawService = (params.get('service') || '').toLowerCase().trim();
      const rawHash = window.location.hash.replace(/^#/, '').toLowerCase().trim();

      const intentKey = rawService || rawTab || rawHash;
      if (!intentKey) return;

      const routeSignature = `${rawService}|${rawTab}|${rawHash}`;

      // On reload with the exact same URL (e.g. RSYA UTM + service/hash), preserve user's localStorage choice
      if (isInitialLoad) {
        try {
          if (window.sessionStorage.getItem(APPLIED_ROUTE_SESSION_KEY) === routeSignature) {
            return;
          }
          window.sessionStorage.setItem(APPLIED_ROUTE_SESSION_KEY, routeSignature);
        } catch {
          // Ignore storage restrictions
        }
      }

      const mapped = SERVICE_ALIAS_MAP[intentKey];

      if (mapped) {
        setActiveTab(mapped.tab);
        if (mapped.serviceId) {
          const targetId = mapped.serviceId;
          setCalcState((prev) => {
            let nextAddons = prev.addonIds;
            if (targetId === 'srv-maxbot') {
              nextAddons = nextAddons.filter((id) => id !== 'max-bot');
            } else if (targetId === 'srv-avitobot') {
              nextAddons = nextAddons.filter((id) => id !== 'avito-bot');
            }
            return {
              ...prev,
              primaryServiceId: targetId,
              addonIds: nextAddons,
              isPriceFrom: false,
            };
          });
        }
        window.setTimeout(() => scrollToSection('services'), 80);
        return;
      }

      if (rawHash === 'brief' || rawHash === 'lead-form') {
        window.setTimeout(() => scrollToSection('lead-form'), 80);
      } else if (rawHash === 'calculator') {
        window.setTimeout(() => scrollToSection('calculator'), 80);
      }
    };

    applyRouteIntent(true);

    const handleHashChange = () => applyRouteIntent(false);
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [scrollToSection]);

  const handleJumpToCategory = (
    category: ServiceCategoryId,
    presetServiceId?: string,
    scrollTarget: 'services' | 'calculator' = 'services'
  ) => {
    setActiveTab(category);
    saveActiveTab(category);
    if (presetServiceId) {
      setCalcState((prev) => {
        let nextAddons = prev.addonIds;
        const selectingBot =
          presetServiceId === 'srv-tgbot' ||
          presetServiceId === 'srv-maxbot' ||
          presetServiceId === 'srv-avitobot';

        if (selectingBot && nextAddons.length === 1 && nextAddons[0] === 'domain-hosting-rf') {
          nextAddons = [];
        }
        if (presetServiceId === 'srv-maxbot') {
          nextAddons = nextAddons.filter((id) => id !== 'max-bot');
        } else if (presetServiceId === 'srv-avitobot') {
          nextAddons = nextAddons.filter((id) => id !== 'avito-bot');
        }
        const nextState: CalculatorState = {
          ...prev,
          primaryServiceId: presetServiceId,
          addonIds: nextAddons,
          isPriceFrom: false,
        };
        saveCalculatorState(nextState);
        return nextState;
      });
    }
    window.setTimeout(() => scrollToSection(scrollTarget), 40);
  };

  const handleSelectPrimaryAndScroll = (primaryId: string) => {
    setActiveTab('sites');
    setCalcState((prev) => ({
      ...prev,
      primaryServiceId: primaryId,
      isPriceFrom: false,
    }));
    scrollToSection('calculator');
  };

  const handleSelectCase = (caseId: 'evgenika' | 'mweb-calc' | 'body-tuning' | 'studio-pulse') => {
    if (caseId === 'evgenika' || caseId === 'mweb-calc') {
      setActiveTab('sites');
      setCalcState({
        primaryServiceId: 'srv-landing',
        addonIds: ['domain-hosting-rf', 'basic-seo'],
        isPriceFrom: false,
      });
    } else if (caseId === 'body-tuning') {
      setActiveTab('webapps');
      setCalcState({
        primaryServiceId: 'srv-webapp-pwa',
        addonIds: ['webapp-maintenance'],
        isPriceFrom: true,
      });
    } else if (caseId === 'studio-pulse') {
      setActiveTab('webapps');
      setCalcState({
        primaryServiceId: 'srv-webapp-dashboard',
        addonIds: ['webapp-retainer'],
        isPriceFrom: true,
      });
    }
    scrollToSection('calculator');
  };

  const handleSelectService = (service: ServiceOption) => {
    setCalcState((prev) => {
      if (service.kind === 'primary') {
        let nextAddons =
          service.alsoAddAddonId && !prev.addonIds.includes(service.alsoAddAddonId)
            ? [...prev.addonIds, service.alsoAddAddonId]
            : prev.addonIds;

        const selectingBot =
          service.id === 'srv-tgbot' ||
          service.id === 'srv-maxbot' ||
          service.id === 'srv-avitobot';

        if (selectingBot && nextAddons.length === 1 && nextAddons[0] === 'domain-hosting-rf') {
          nextAddons = [];
        }

        if (service.id === 'srv-maxbot') {
          nextAddons = nextAddons.filter((id) => id !== 'max-bot');
        } else if (service.id === 'srv-avitobot') {
          nextAddons = nextAddons.filter((id) => id !== 'avito-bot');
        }

        const nextState: CalculatorState = {
          ...prev,
          primaryServiceId: service.id,
          addonIds: nextAddons,
          isPriceFrom: false,
        };
        saveCalculatorState(nextState);
        return nextState;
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

  const handleResetBriefDraft = () => {
    setBriefDraft(DEFAULT_BRIEF_DRAFT);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-transparent text-[#0F172A] flex flex-col">
      <Header onRequestPrototype={() => scrollToSection('lead-form', true)} />

      <main className="flex-1">
        <HeroSection
          copyMode={copyMode}
          calcState={calcState}
          briefDraft={briefDraft}
          onRequestPrototype={() => scrollToSection('lead-form', true)}
          onJumpToCalculator={() => scrollToSection('calculator')}
          onQuickSelectDirection={(category, serviceId) =>
            handleJumpToCategory(category, serviceId, 'calculator')
          }
        />

        <WhyMWebSection copyMode={copyMode} />

        <ServiceComparisonSection
          copyMode={copyMode}
          onSelectServiceAndScroll={handleSelectPrimaryAndScroll}
          onOpenBotsCatalog={() => handleJumpToCategory('bots', 'srv-tgbot')}
        />

        <ServicesAndCalculator
          calcState={calcState}
          briefDraft={briefDraft}
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          onSelectService={handleSelectService}
          onToggleAddon={handleToggleAddon}
          onReset={handleResetCalculator}
          onProceedToLead={() => scrollToSection('lead-form', true)}
          copyMode={copyMode}
          onToggleCopyMode={setCopyMode}
        />

        <CasesSection onSelectCase={handleSelectCase} />

        <ProcessAndProof copyMode={copyMode} />

        <CrimeaAndFaqSection />

        <LeadCaptureSection
          calcState={calcState}
          briefDraft={briefDraft}
          onChangeBriefDraft={setBriefDraft}
          onResetBriefDraft={handleResetBriefDraft}
          nameInputRef={contactInputRef}
        />
      </main>

      <Footer
        calcState={calcState}
        briefDraft={briefDraft}
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onUnlockDevMode={() => setDevModalOpen(true)}
      />

      <Suspense fallback={null}>
        {privacyOpen && (
          <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
        )}
        {devModalOpen && (
          <ProposalModal
            isOpen={devModalOpen}
            onClose={() => setDevModalOpen(false)}
            calcState={calcState}
            onUpdateCalcState={setCalcState}
          />
        )}
      </Suspense>
    </div>
  );
}
