/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Slide {
  id: string;
  number: string;
  category: string;
  title: string;
  subtitle?: string;
  content: string;
  layout: 'cover' | 'split' | 'grid' | 'cards' | 'chart' | 'flow' | 'detail';
  bgColor: 'dark' | 'light';
  caption?: string;
}

export interface TicketState {
  step: number;
  language: 'English' | 'Hindi' | 'Kannada' | 'Telugu' | 'Tamil' | 'Marathi';
  destination: string;
  source: string;
  ticketType: 'Adult' | 'Child';
  passengerCount: number;
  fare: number;
  paymentMethod: 'UPI' | 'Card' | 'Cash';
  isPaid: boolean;
  isPrinting: boolean;
  ticketNumber: string;
}

export interface ROIConfig {
  coachesCount: number;
  ticketsSoldPerCoachDaily: number;
  averageFare: number;
  capexPerMachine: number;
  annualOpexPerMachine: number;
}
