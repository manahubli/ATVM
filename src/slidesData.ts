/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Slide } from './types';

export const SLIDES_DATA: Slide[] = [
  {
    id: 'intro',
    number: '01',
    category: 'VISUAL DPR',
    title: 'Onboard General Compartment Ticket Vending Machine',
    subtitle: 'Indian passenger-train explanatory deck with animated visual panels for how onboard ticketing works.',
    content: 'Prepared for Indian Railways / Railway Board / Zonal Railways. Introducing self-service ticket access directly inside unreserved general class coaches.',
    layout: 'cover',
    bgColor: 'dark',
    caption: 'OGCTVM visual DPR | animated GIF panels play in slideshow mode'
  },
  {
    id: 'why-it-matters',
    number: '02',
    category: 'WHY IT MATTERS',
    title: 'Unreserved passengers need ticketing where the crowd actually is.',
    subtitle: 'The project shifts ticket access from only the station counter to the coach itself.',
    content: 'Unreserved tickets account for over 85% of Indian Railways\' absolute passenger volume. However, physical constraints at stations lead to substantial operational friction and lost potential earnings.',
    layout: 'cards',
    bgColor: 'light',
    caption: 'Source: User-supplied DPR, 2026'
  },
  {
    id: 'passenger-flow',
    number: '03',
    category: 'ANIMATED PASSENGER FLOW',
    title: 'A passenger can complete the ticket journey in six simple steps.',
    subtitle: 'Designed for high simplicity, rapid decision making, and localized languages.',
    content: 'In standard operations, a commuter can secure their physical ticket or digital QR ticket within 30 seconds of approaching the machine.',
    layout: 'flow',
    bgColor: 'light',
    caption: 'Source: User-supplied DPR, 2026'
  },
  {
    id: 'coach-system-loop',
    number: '04',
    category: 'COACH-TO-SYSTEM LOOP',
    title: 'Every onboard transaction becomes a traceable railway record.',
    subtitle: 'Secure real-time transaction processing and telemetry synchronization.',
    content: 'The machine relies on dual-SIM cellular mesh setups to handle encrypted ticket verification with the central CRIS (Centre for Railway Information Systems) servers.',
    layout: 'split',
    bgColor: 'dark',
    caption: 'Architecture from DPR component list and integration targets'
  },
  {
    id: 'machine-view',
    number: '05',
    category: 'MACHINE VIEW',
    title: 'The machine is designed like rugged coach equipment, not a fragile kiosk.',
    subtitle: 'Extreme durability, fail-safes, and continuous power protections.',
    content: 'Engineered specifically for the extreme dusty, hot, high-vibration environments of Indian Railways general compartments.',
    layout: 'grid',
    bgColor: 'light',
    caption: 'Hardware stack from DPR sections 6 and Annexure A'
  },
  {
    id: 'coach-context',
    number: '06',
    category: 'INDIAN COACH CONTEXT',
    title: 'The design must work in real general-compartment conditions.',
    subtitle: 'Accounting for severe overcrowding, linguistic diversity, and spotty cellular connectivity.',
    content: 'These visuals are intentionally Indian in setting, while avoiding unofficial use of protected railway identity marks.',
    layout: 'cards',
    bgColor: 'light',
    caption: 'Source: User-supplied DPR, 2026'
  },
  {
    id: 'pilot-economics',
    number: '07',
    category: 'PILOT ECONOMICS',
    title: 'The 100-coach pilot can pay back quickly if leakage recovery materializes.',
    subtitle: 'Substantial revenue upside against a controlled capex pilot implementation.',
    content: 'Based on unreserved ticket recovery calculations, assuming just Rs 3,000 additional ticket recovery per coach per day leads to a highly lucrative payback index.',
    layout: 'chart',
    bgColor: 'light',
    caption: 'Financial figures from DPR section 12; payback is inferred'
  },
  {
    id: 'revenue-projections',
    number: '08',
    category: 'REVENUE PROJECTIONS',
    title: 'Multi-Factor Revenue Optimization Projections',
    subtitle: 'Quantifying high-recovery ticketless sales, administrative savings, and impulse short-trips.',
    content: 'Onboard transaction convenience converts uncaptured passenger demand into official revenue. By reducing boarding-queue friction, optimizing counter staff allocation, and encouraging micro-stops, the OGCTVM unlocks multiple revenue streams.',
    layout: 'grid',
    bgColor: 'light',
    caption: 'Projections modeled on a proposed 100-coach Pilot Campaign'
  },
  {
    id: 'route-intelligence',
    number: '09',
    category: 'ROUTE-LOCKED INTELLIGENCE',
    title: 'Route-Locked Intelligence',
    subtitle: 'Preventing ticket hoarding and out-of-boundary journey booking via active GPS fencing.',
    content: 'The ticketing interface dynamically adjusts using onboard GPS, allowing passengers to buy tickets only to upcoming stops on the train’s active run.',
    layout: 'split',
    bgColor: 'dark',
    caption: 'Advanced preventative guardrail algorithms'
  },
  {
    id: 'risk-controls',
    number: '10',
    category: 'RISK CONTROLS',
    title: 'Risk management must cover the machine, money, network and user behaviour together.',
    subtitle: 'Comprehensive physical and operational risk mitigation matrix.',
    content: 'Operating unsupervised vending machines in general-class coaches presents risks that require active hardware and operational solutions.',
    layout: 'grid',
    bgColor: 'light',
    caption: 'Risk and mitigation list from DPR section 14'
  },
  {
    id: 'kpi-dashboard',
    number: '11',
    category: 'KPI DASHBOARD',
    title: 'A small KPI dashboard makes adoption, compliance and system health visible.',
    subtitle: 'Consolidated real-time operational dashboard for railway executives.',
    content: 'Maintaining visibility across zonal regions guarantees immediate alert resolutions and guides technical rollout decisions.',
    layout: 'cards',
    bgColor: 'light',
    caption: 'KPI targets from DPR section 19'
  },
  {
    id: 'benefits',
    number: '12',
    category: 'PASSENGER AND RAILWAY BENEFITS',
    title: 'The same onboard action improves passenger convenience and railway control.',
    subtitle: 'A symbiotic ecosystem that elevates the standard of unreserved Class-II travel.',
    content: 'While passengers bypass hours of stress at pre-boarding terminals, the Ministry secures dynamic travel metrics and maximum fare collection transparency.',
    layout: 'split',
    bgColor: 'light',
    caption: 'Source: User-supplied DPR, 2026'
  },
  {
    id: 'implementation-scale',
    number: '13',
    category: 'IMPLEMENTATION',
    title: 'Scale only after each phase proves uptime, adoption and maintenance readiness.',
    subtitle: 'Phase-gated deployment strategy over 42 months to ensure absolute stability.',
    content: 'Recommended pilot routes: high-density suburban, MEMU/DEMU, NCR, and high-volume pilgrim corridors.',
    layout: 'flow',
    bgColor: 'dark',
    caption: 'Implementation phases from DPR section 18'
  },
  {
    id: 'decision-ask',
    number: '14',
    category: 'DECISION ASK',
    title: 'Approve a high-density pilot with integration, maintenance and awareness guardrails.',
    subtitle: 'Immediate request parameters for sanctioning the initial 100-coach trial.',
    content: 'Establish Indian Railways as a trailblazer of convenient, digitized unreserved transport systems worldwide.',
    layout: 'detail',
    bgColor: 'dark',
    caption: 'Decision summary derived from DPR recommendations'
  },
  {
    id: 'swr-vision',
    number: '15',
    category: 'THE VISION FOR SWR',
    title: 'A Seamless, Digital Journey for Every Commuter',
    subtitle: 'South Western Railway sets a new benchmark for passenger convenience and revenue recovery across India.',
    content: 'By placing digital ticketing where the passengers actually are—inside the coach—South Western Railway pioneers comfortable transit options for millions of daily commuters.',
    layout: 'cover',
    bgColor: 'dark',
    caption: 'Official project proposal deck'
  }
];
