/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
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
import { INITIAL_LEADS } from './data/servicesData';
import { QuoteLead, MeetBooking } from './types';
import { MessageSquare, Calendar } from 'lucide-react';

export default function App() {
  // Selected services state in calculator and ROI simulator
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'web_ecommerce',
    'ai_automation',
    'erp_crm_pos'
  ]);

  // Lead / Quote calculation snapshot transferred to form
  const [formQuoteSnapshot, setFormQuoteSnapshot] = useState<{
    serviceNames: string[];
    scale: string;
    totalUSD: number;
    totalBOB: number;
    timeline: string;
  } | null>(null);

  // Modals state
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [privacyTab, setPrivacyTab] = useState<'privacy' | 'terms' | 'nda'>('privacy');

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
  const handleProceedToForm = (summary: {
    serviceNames: string[];
    scale: string;
    totalUSD: number;
    totalBOB: number;
    timeline: string;
  }) => {
    setFormQuoteSnapshot(summary);
    const formEl = document.getElementById('contacto');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Add new lead from contact form
  const handleLeadSubmitted = (newLead: QuoteLead) => {
    setLeads(prev => [newLead, ...prev]);
  };

  // Handle meeting booking confirmation
  const handleBookingConfirmed = (booking: MeetBooking) => {
    // Also record it into CRM leads
    const meetLead: QuoteLead = {
      id: `COT-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: booking.createdAt,
      clientName: booking.clientName,
      brandName: booking.brandName,
      email: booking.clientEmail,
      phone: booking.clientPhone,
      scale: 'Consultoría Estratégica',
      selectedServices: ['Sesión de Diagnóstico Google Meet (30 min)'],
      totalEstimateUSD: 0,
      totalEstimateBOB: 0,
      estimatedWeeks: '30 min sesión',
      scheduledMeet: `${booking.date} · ${booking.timeSlot}`,
      status: 'reunion_agendada',
      notes: `Enlace de Meet generado: ${booking.meetLink}`
    };
    setLeads(prev => [meetLead, ...prev]);
  };

  const handleOpenPrivacy = (tab: 'privacy' | 'terms' | 'nda' = 'privacy') => {
    setPrivacyTab(tab);
    setIsPrivacyOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#141414] text-neutral-100 flex flex-col font-sans selection:bg-[#E0445C] selection:text-white">
      {/* Top Navbar */}
      <Navbar
        onOpenScheduler={() => setIsSchedulerOpen(true)}
      />

      {/* Main Page Flow */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero onOpenScheduler={() => setIsSchedulerOpen(true)} />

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
          onOpenScheduler={() => setIsSchedulerOpen(true)}
        />

        {/* 5. Real-Time Profitability & ROI Dashboard */}
        <RoiDashboard 
          selectedServices={selectedServices} 
          onToggleService={handleToggleService}
        />

        {/* 6. Portfolio Showcase (Carrusel de Proyectos de Transformación Digital) */}
        <PortfolioShowcase
          onOpenScheduler={() => setIsSchedulerOpen(true)}
          onSelectServiceForQuote={handleSelectServiceFromShowcase}
        />

        {/* 7. Testimonials & Verified Case Studies */}
        <Testimonials />

        {/* 7. Frequently Asked Questions (Pre-Sales & Technical Requirements) */}
        <FaqSection onOpenScheduler={() => setIsSchedulerOpen(true)} />

        {/* 8. High-Conversion Contact Form */}
        <ContactForm
          initialQuoteData={formQuoteSnapshot}
          onSubmitLead={handleLeadSubmitted}
          onOpenScheduler={() => setIsSchedulerOpen(true)}
          onOpenPrivacy={() => handleOpenPrivacy('nda')}
        />
      </main>

      {/* Corporate Footer */}
      <Footer
        onOpenScheduler={() => setIsSchedulerOpen(true)}
        onOpenPrivacy={handleOpenPrivacy}
      />

      {/* Google Meet 30-min Booking Modal */}
      <MeetScheduler
        isOpen={isSchedulerOpen}
        onClose={() => setIsSchedulerOpen(false)}
        onBookingConfirmed={handleBookingConfirmed}
      />

      {/* Privacy, Terms of Service & NDA Modal */}
      <PrivacyTermsModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
        initialTab={privacyTab}
      />

      {/* Floating Fast Conversion Bar (WhatsApp & Google Meet quick triggers) */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
        <button
          onClick={() => setIsSchedulerOpen(true)}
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
