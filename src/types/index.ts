export type ServiceTier = 'essential' | 'growth' | 'enterprise';

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  deliverables: string[];
  businessImpact: string;
  basePriceUSD: number;
  basePriceBOB: number;
  estimatedWeeks: number;
  popular?: boolean;
}

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  services: ServiceItem[];
  highlightMetric: string;
  image?: string;
}

export interface QuoteCalculation {
  selectedServiceIds: string[];
  scale: 'boutique' | 'growing' | 'retail_chain';
  supportTier: 'standard' | 'priority' | 'dedicated_247';
  implementationUrgency: 'standard' | 'express';
  totalPriceUSD: number;
  totalPriceBOB: number;
  estimatedWeeksMin: number;
  estimatedWeeksMax: number;
  breakdown: {
    serviceId: string;
    name: string;
    priceUSD: number;
    priceBOB: number;
  }[];
}

export interface MeetBooking {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  brandName: string;
  date: string;
  timeSlot: string; // e.g. "09:30 - 10:00"
  durationMinutes: 30;
  meetLink: string;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface QuoteSummary {
  serviceNames: string[];
  scale: string;
  totalUSD: number;
  totalBOB: number;
  timeline: string;
}

export interface QuoteLead {
  id: string;
  createdAt: string;
  clientName: string;
  brandName: string;
  email: string;
  phone: string;
  scale: string;
  selectedServices: string[];
  totalEstimateUSD: number;
  totalEstimateBOB: number;
  estimatedWeeks: string;
  message?: string;
  scheduledMeet?: string;
  status: 'nuevo' | 'contactado' | 'reunion_agendada' | 'propuesta_enviada' | 'ganado' | 'cerrado';
  notes?: string;
}
