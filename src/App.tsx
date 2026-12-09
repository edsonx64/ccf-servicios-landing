/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyItMatters } from './components/WhyItMatters';
import { ServicesShowcase } from './components/ServicesShowcase';
import { QuoteCalculator } from './components/QuoteCalculator';
import { RoiDashboard } from './components/RoiDashboard';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { Testimonials } from './components/Testimonials';
import { FaqSection } from './components/FaqSection';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { MeetScheduler } from './components/MeetScheduler';
import { PrivacyTermsModal } from './components/PrivacyTermsModal';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { INITIAL_LEADS } from './data/servicesData';
import { QuoteLead, QuoteSummary } from './types';
import { MessageSquare, Calendar } from 'lucide-react';
import { grantMetaPixelConsent, revokeMetaPixelConsent, trackMetaPixelEvent } from './metaPixel';

type MarketingConsent = 'accepted' | 'rejected' | null;
const MARKETING_CONSENT_KEY = 'ccf_meta_marketing_consent_v1';
const legalTabForPath = () => {
  const path = window.location.pathname.replace(/\/$/, '');
  return path === '/privacidad' ? 'privacy' : path === '/terminos' ? 'terms' : null;
};

const readMarketingConsent = (): MarketingConsent => {
  try {
    const saved = localStorage.getItem(MARKETING_CONSENT_KEY);
    return saved === 'accepted' || saved === 'rejected' ? saved : null;
  } catch {
    return null;
  }
};

export default function App() {
  const [marketingConsent, setMarketingConsent] = useState<MarketingConsent>(readMarketingConsent);
  const [isCookieBannerOpen, setIsCookieBannerOpen] = useState(() => readMarketingConsent() === null);
  const viewedMarketingSections = useRef(new Set<string>());
  // Selected services state in calculator and ROI simulator
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'web_ecommerce',
    'ai_automation',
    'erp_crm_pos'
  ]);

  // Lead / Quote calculation snapshot transferred to form
  const [formQuoteSnapshot, setFormQuoteSnapshot] = useState<QuoteSummary | null>(null);
  const [schedulerQuoteSnapshot, setSchedulerQuoteSnapshot] = useState<QuoteSummary | null>(null);

  // Modals state
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(() => legalTabForPath() !== null);
  const [privacyTab, setPrivacyTab] = useState<'privacy' | 'terms' | 'nda'>(() => legalTabForPath() ?? 'privacy');

  useEffect(() => {
    const syncLegalPath = () => {
      const tab = legalTabForPath();
      if (tab) setPrivacyTab(tab);
      setIsPrivacyOpen(tab !== null);
    };
    window.addEventListener('popstate', syncLegalPath);
    return () => window.removeEventListener('popstate', syncLegalPath);
  }, []);

  // Leads list persisted in localStorage
  const [leads, setLeads] = useState<QuoteLead[]>(() => {
    try {
      const stored = localStorage.getItem('ccf_fashion_leads');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error('Error loading leads from storage', e);
    }
    return INITIAL_LEADS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('ccf_fashion_leads', JSON.stringify(leads));
    } catch (e) {
      console.error('Error saving leads to storage', e);
    }
  }, [leads]);

  useEffect(() => {
    if (marketingConsent === 'accepted') {
      grantMetaPixelConsent();
    } else {
      revokeMetaPixelConsent();
    }
  }, [marketingConsent]);

  useEffect(() => {
    if (marketingConsent !== 'accepted') return;
    if (!('IntersectionObserver' in window)) return;

    const sectionEvents = new Map([
      ['calculadora', 'CalculatorView'],
      ['portfolio', 'SuccessCasesView'],
      ['faq', 'FAQView'],
    ]);
    const viewedSections = viewedMarketingSections.current;
    const initializedSections = new Set<string>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const sectionId = (entry.target as HTMLElement).id;
        const eventName = sectionEvents.get(sectionId);
        if (!eventName || !initializedSections.has(sectionId)) {
          initializedSections.add(sectionId);
          return;
        }
        if (viewedSections.has(sectionId) || !entry.isIntersecting || entry.intersectionRatio < 0.5) return;

        viewedSections.add(sectionId);
        trackMetaPixelEvent(eventName, true);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.5 });

    sectionEvents.forEach((_, sectionId) => {
      const section = document.getElementById(sectionId);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [marketingConsent]);

  const saveMarketingConsent = (consent: Exclude<MarketingConsent, null>) => {
    try {
      localStorage.setItem(MARKETING_CONSENT_KEY, consent);
    } catch {
      // Keep the choice for this page view if browser storage is unavailable.
    }
    setMarketingConsent(consent);
    setIsCookieBannerOpen(false);
  };

  // Handlers for services
  const handleToggleService = (serviceId: string) => {
    setSelectedServices(prev =>
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleApplyPreset = (serviceIds: string[]) => {
    setSelectedServices(serviceIds);
  };

  const handleSelectServiceFromShowcase = (serviceId: string) => {
    if (!selectedServices.includes(serviceId)) {
      setSelectedServices(prev => [...prev, serviceId]);
    }
    // Scroll smoothly to calculator
    const el = document.getElementById('calculadora');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Transfer from calculator to contact form
  const handleProceedToForm = (summary: QuoteSummary) => {
    setFormQuoteSnapshot(summary);
    const formEl = document.getElementById('contacto');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openScheduler = () => {
    trackMetaPixelEvent('ScheduleStart', true);
    setSchedulerQuoteSnapshot(null);
    setIsSchedulerOpen(true);
  };

  const openSchedulerForQuote = (summary: QuoteSummary) => {
    trackMetaPixelEvent('ScheduleStart', true);
    setSchedulerQuoteSnapshot(summary);
    setIsSchedulerOpen(true);
  };

  const handleFormStart = () => trackMetaPixelEvent('FormStart', true);
  const handleBookingConfirmed = () => trackMetaPixelEvent('Schedule');
  const handleWhatsAppClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest('a[href]');
    if (link instanceof HTMLAnchorElement && link.href.startsWith('https://wa.me/')) {
      trackMetaPixelEvent('Contact');
    }
  };

  // Add new lead from contact form
  const handleLeadSubmitted = (newLead: QuoteLead) => {
    trackMetaPixelEvent('Lead');
    setLeads(prev => [newLead, ...prev]);
  };

  const handleOpenPrivacy = (tab: 'privacy' | 'terms' | 'nda' = 'privacy') => {
    if (tab !== 'nda') {
      const path = tab === 'privacy' ? '/privacidad' : '/terminos';
      if (window.location.pathname !== path) window.history.pushState(null, '', path);
    }
    setPrivacyTab(tab);
    setIsPrivacyOpen(true);
  };

  const handleClosePrivacy = () => {
    if (legalTabForPath()) window.history.replaceState(null, '', '/');
    setIsPrivacyOpen(false);
  };

  const handleLegalTabChange = (tab: 'privacy' | 'terms' | 'nda') => {
    if (!legalTabForPath()) return;
    const path = tab === 'privacy' ? '/privacidad' : tab === 'terms' ? '/terminos' : '/';
    window.history.replaceState(null, '', path);
  };

  return (
    <div
      className="min-h-screen bg-[#141414] text-neutral-100 flex flex-col font-sans selection:bg-[#E0445C] selection:text-white"
      onClickCapture={handleWhatsAppClick}
    >
      {/* Top Navbar */}
      <Navbar
        onOpenScheduler={openScheduler}
      />

      {/* Main Page Flow */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero onOpenScheduler={openScheduler} />

        {/* 2. ¿Por Qué Esto Importa? Hard Data & Strategy */}
        <WhyItMatters />

        {/* 3. 7 Macro-Ecosystems & 13 Solutions */}
        <ServicesShowcase
          onSelectServiceForQuote={handleSelectServiceFromShowcase}
        />

        {/* 4. Interactive Scope & Investment Calculator */}
        <QuoteCalculator
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          onApplyPreset={handleApplyPreset}
          onProceedToForm={handleProceedToForm}
          onOpenScheduler={openScheduler}
          onScheduleQuote={openSchedulerForQuote}
        />

        {/* 5. Real-Time Profitability & ROI Dashboard */}
        <RoiDashboard 
          selectedServices={selectedServices} 
          onToggleService={handleToggleService}
        />

        {/* 6. Portfolio Showcase (Carrusel de Proyectos de Transformación Digital) */}
        <PortfolioShowcase
          onOpenScheduler={openScheduler}
          onSelectServiceForQuote={handleSelectServiceFromShowcase}
        />

        {/* 7. Testimonials & Verified Case Studies */}
        <Testimonials />

        {/* 7. Frequently Asked Questions (Pre-Sales & Technical Requirements) */}
        <FaqSection onOpenScheduler={openScheduler} />

        {/* 8. High-Conversion Contact Form */}
        <ContactForm
          initialQuoteData={formQuoteSnapshot}
          onSubmitLead={handleLeadSubmitted}
          onFormStart={handleFormStart}
          onOpenScheduler={openScheduler}
          onOpenPrivacy={() => handleOpenPrivacy('nda')}
        />
      </main>

      {/* Corporate Footer */}
      <Footer
        onOpenScheduler={openScheduler}
        onOpenPrivacy={handleOpenPrivacy}
        onManageCookies={() => setIsCookieBannerOpen(true)}
      />

      {/* Google Meet 30-min Booking Modal */}
      <MeetScheduler
        isOpen={isSchedulerOpen}
        onClose={() => { setIsSchedulerOpen(false); setSchedulerQuoteSnapshot(null); }}
        quoteSummary={schedulerQuoteSnapshot}
        onBookingConfirmed={handleBookingConfirmed}
      />

      {/* Privacy, Terms of Service & NDA Modal */}
      <PrivacyTermsModal
        isOpen={isPrivacyOpen}
        onClose={handleClosePrivacy}
        onTabChange={handleLegalTabChange}
        initialTab={privacyTab}
      />

      {isCookieBannerOpen && (
        <CookieConsentBanner
          onAccept={() => saveMarketingConsent('accepted')}
          onReject={() => saveMarketingConsent('rejected')}
          onOpenPrivacy={() => handleOpenPrivacy('privacy')}
        />
      )}

      {/* Floating Fast Conversion Bar (WhatsApp & Google Meet quick triggers) */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
        <button
          onClick={openScheduler}
          className="hidden sm:flex items-center gap-2 px-3.5 py-2.5 bg-neutral-900/90 hover:bg-neutral-800 text-neutral-200 hover:text-white border border-neutral-700/80 rounded-full shadow-lg backdrop-blur-md text-xs font-semibold transition-all hover:scale-105"
        >
          <Calendar className="w-4 h-4 text-[#1FBBA3]" />
          <span>Agendar Meet (9-11 / 3-6)</span>
        </button>

        <a
          href="https://wa.me/59178298222?text=Hola,%20quisiera%20cotizar%20un%20ecosistema%20digital%20para%20mi%20marca%20de%20moda."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 px-4 py-3 bg-[#25D366] hover:bg-[#1faa4f] text-white rounded-full shadow-2xl transition-all hover:scale-105 group"
          title="WhatsApp Oficial: +591 78298222"
        >
          <MessageSquare className="w-5 h-5 fill-current shrink-0" />
          <div className="flex flex-col text-left leading-none">
            <span className="text-[10px] font-semibold tracking-wider uppercase text-white/90">
              ¿Hablamos de tu marca?
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Cotizar por WhatsApp
            </span>
          </div>
        </a>
      </div>
    </div>
  );
}
