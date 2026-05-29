/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import SlideDeck from './components/SlideDeck';
import TicketSimulator from './components/TicketSimulator';
import ROICalculator from './components/ROICalculator';
import KPIDashboard from './components/KPIDashboard';
import { SLIDES_DATA } from './slidesData';
import { 
  Building2, 
  HelpCircle, 
  Layers, 
  QrCode, 
  Calculator, 
  Activity, 
  Sparkles, 
  TrendingUp, 
  ChevronDown, 
  BookOpen,
  MapPin, 
  AlertCircle,
  Download,
  FileText,
  FileCode,
  Printer,
  Check
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'presentation' | 'simulator' | 'roi' | 'kpis'>('presentation');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [reportSuccess, setReportSuccess] = useState<boolean>(false);
  const [jsonSuccess, setJsonSuccess] = useState<boolean>(false);
  const [htmlSuccess, setHtmlSuccess] = useState<boolean>(false);

  const downloadExecutiveReport = () => {
    const reportText = `# DETAILED EXECUTIVE REPORT & PROPOSAL: INTEGRATING ONBOARD TICKET VENDING MACHINES (OGCTVM)

**Authority:** South Western Railway (SWR) Division, Indian Railways
**Target Audience:** Railway Board / Zonal General Managers / Passenger Amenities Committee
**Issue Date:** May 29, 2026

---

## 1. PROJECT SCOPE & THE CRITICAL PROBLEM
Historically, second-class unreserved compartments account for over **85%** of the physical passenger volume across the Indian Railways network. However, physical ticket generation at terminal stations creates massive operational congestion:
1. **Severe Counter Crowding:** Commuters lose significant pre-departure time in long queues, which directly results in missed train rides.
2. **Forced Ticketless Journeys:** Because passengers face tight timelines, many board General compartments without purchasing valid travel cards.
3. **Severe Revenue Leakage:** Extreme onboard crowding makes physical inspection by ticket examiners extremely challenging, causing lost potential earnings.

The **Onboard General Compartment Ticket Vending Machine (OGCTVM)** places unreserved self-ticketing inside the carriage itself. Commuters scan dynamic UPI QR codes or tap credit cards and secure physical travel receipts in less than 30 seconds.

---

## 2. PASSENGER TRANSACTION STEP-BY-STEP FLOW
The self-service panel is designed with massive touchscreen interfaces to operate smoothly inside packed cabins:
- **Step 1: Dialect Selection:** English, Hindi, Kannada, Telugu, Tamil, and Marathi options.
- **Step 2: Active Geo-Locked Destination:** Built-in GPS sensors automatically lock onto corresponding train coordinates. Past stations are grayed out, avoiding ticket hoarding or unauthorized route purchases.
- **Step 3: Configuration details:** Passengers choose classes and specify adults or children counts.
- **Step 4: Fare Confirmation:** Real-time lookup database calculates precise UTS fares.
- **Step 5: Dynamic Cashless UPI or Tap:** Complete secure payment through BHIM UPI QR codes or card tap interfaces.
- **Step 6: High-Speed Thermal Output:** Dispenses a physical thermal ticket with verified CRIS cryptographic parameters.

---

## 3. UNCOMPROMISING HARDWARE REQUISITES
Standard kiosks fail inside turbulent unreserved compartments. The OGCTVM is spec'd to IP54 ruggedized tolerances:
- **Steel Enclosures:** Durable reinforced chassis prevents physical theft and tampering attempts.
- **polycarbonate screen:** 15-inch touch panel holds up against physical impacts and continuous dust.
- **Continuous Power Backups (UPS):** Integrated rechargeable battery cells prevent technical resets during regular generator changes.
- **Redundant Cellular Mesh:** Dual GPRS/4G SIM receivers cache sync logs inside a secure offline queue during tunnels or rural blank zones.

---

## 4. FEASIBILITY MODELS & INVESTMENT ROI ANALYSIS
Financial viability metrics for an initial 100-coach deployment show highly lucrative payback speeds:
- **Estimated Pilot capex:** ₹3.75 Crore (Procurement, physical casing, terminal units, software system integrations).
- **Zonal Annual maintenance Opex:** ₹0.30 Crore (inclusive of GPRS SIM connections, technical AMC, and thermal consumables).
- **Assumed daily incremental recoveries:** Recovering just 50 ticketless travelers per coach daily at an average fare of ₹60 yields ₹3,000 extra per coach per day.
- **Incremental Annual Revenue:** **₹10.95 Crore** per annum.
- **Payback Speed:** **< 5 Months** from active mobilization.

---

## 5. REQUISITE GO-LIVE RECOMMENDATIONS & ACTION ITEMS
We propose immediate sanction of the initial 100-coach trial corridor to demonstrate field capabilities:
1. **Sanction Mysore-Bangalore local routes as trial testbed.**
2. **Setup secure sandbox environments with CRIS (Centre for Railway Information Systems).**
3. **Verify strict 98% machine uptime targets via standardized Annual Maintenance Contracts (AMC).**

---
*End of executive briefing. Document prepared by South Western Railway Division (UBL).*
`;

    const blob = new Blob([reportText], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'SWR_OGCTVM_Executive_Proposal.md');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setReportSuccess(true);
    setTimeout(() => setReportSuccess(false), 3000);
  };

  const downloadSlideDeckJSON = () => {
    const jsonStr = JSON.stringify(SLIDES_DATA, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'swr_ogctvm_presentation_data.json');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setJsonSuccess(true);
    setTimeout(() => setJsonSuccess(false), 3000);
  };

  const downloadPrintableHTMLHandout = () => {
    const slidesHTML = SLIDES_DATA.map(slide => `
      <div class="slide bg-white text-slate-900 p-8 rounded-xl border border-slate-200 shadow-sm max-w-4xl mx-auto my-8 page-break-after relative">
        <div class="flex justify-between items-center pb-4 border-b border-slate-100 mb-6">
          <span class="text-xs tracking-wider text-amber-600 font-bold uppercase font-mono">${slide.category}</span>
          <span class="font-mono text-xs text-slate-400 font-bold">SECTION ${slide.number}</span>
        </div>
        <h2 class="text-2xl font-serif font-black text-slate-900 tracking-tight mb-2">${slide.title}</h2>
        ${slide.subtitle ? `<p class="text-sm text-slate-500 mb-4 font-sans italic">${slide.subtitle}</p>` : ''}
        <div class="text-sm text-slate-700 leading-relaxed font-sans mb-6">
          <p>${slide.content}</p>
        </div>
        <div class="border-t border-slate-100 pt-4 mt-auto text-[10px] text-slate-400 font-mono">
          ${slide.caption || 'Onboard Ticket Vending Machine DPR'}
        </div>
      </div>
    `).join('');

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SWR OGCTVM Presentation Handout</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    @media print {
      body { background: white !important; font-size: 12pt; }
      .slide { page-break-after: always; border: none !important; box-shadow: none !important; margin: 0 !important; padding: 2cm !important; }
      .no-print { display: none !important; }
    }
  </style>
</head>
<body class="bg-slate-50 text-slate-800 py-10 px-4 min-h-screen">
  <div class="max-w-4xl mx-auto text-center mb-8 no-print">
    <h1 class="text-3xl font-black text-slate-900">SWR OGCTVM PROPOSAL HANDOUT</h1>
    <p class="text-sm text-slate-550 mt-2">Print this page or save as PDF (Ctrl+P / Cmd+P) to generate the complete 15-slide executive document.</p>
    <button onclick="window.print()" class="mt-4 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2 px-6 rounded-lg shadow cursor-pointer transition-all">
      Print to PDF / Paper Layout
    </button>
  </div>
  <div class="space-y-6">
    ${slidesHTML}
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'swr_ogctvm_presentation_handout.html');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setHtmlSuccess(true);
    setTimeout(() => setHtmlSuccess(false), 3000);
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const FAQS = [
    {
      q: "How does the machine handle situations with no cellular network in rural areas?",
      a: "The OGCTVM contains a robust offline cryptographic queue. If 4G or GPRS signals drop, the touchscreen continues to accept cashless payments and prints valid physical tickets. The transaction token is enqueued locally and synced back to Centre for Railway Information Systems (CRIS) servers as soon as cell service restores."
    },
    {
      q: "What prevents passengers from printing tickets for arbitrary routes or hoarding them?",
      a: "The system is equipped with Route-Locked Intelligence powered by an onboard GPS antenna. It locks onto the physical train coordinate boundary, continuously graying out station options that have already been passed. Corridors are locked, meaning passengers can only select valid upcoming stops on that train's active journey."
    },
    {
      q: "How is physical damage and vandalism managed in crowded general coaches?",
      a: "The machine housing is built like heavy industrial switchgear, not a fragile commercial kiosk. It features an IP54 dust-proof steel chassis, an impact-resistant, high-strength tempered polycarbonate display panel, dual physical keylock security systems, and internal pressure/motion tamper sensors connected to telemetry alarms."
    },
    {
      q: "How does the digital UPI transaction model increase absolute railway revenue?",
      a: "By allowing unreserved commuters to buy tickets inside the compartment, the railway recovers substantial revenue leakage from forced ticketless journeys caused by massive pre-boarding queues. Unreserved travelers bypass hours of terminal stress, increasing booking volume by converting ticketless travelers into honest, fare-paying passengers."
    }
  ];

  return (
    <div id="application-root-container" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between font-sans">
      
      {/* Upper Navigation Rail */}
      <header id="app-top-branding-bar" className="bg-slate-900 border-b border-slate-800 py-3.5 px-6 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg text-amber-500 shadow-sm flex items-center justify-center">
              <Building2 className="w-5 h-5 animate-pulse" />
            </div>
            <div className="text-left">
              <span className="text-[10px] tracking-widest text-amber-500 font-extrabold uppercase font-mono block">SOUTH WESTERN RAILWAY</span>
              <h1 className="text-sm font-extrabold text-slate-50 uppercase tracking-tight font-sans">OGCTVM Onboard Self-Service</h1>
            </div>
          </div>

          {/* Quick Sandbox Selector Tabs */}
          <nav id="app-tab-navigation" className="flex gap-1.5 bg-slate-950 p-1.5 rounded-lg border border-slate-800">
            {[
              { id: 'presentation', label: 'Interactive Slide Deck', icon: Layers },
              { id: 'simulator', label: 'Ticket Simulator', icon: QrCode },
              { id: 'roi', label: 'ROI Estimator', icon: Calculator },
              { id: 'kpis', label: 'Live Telemetry', icon: Activity }
            ].map((tab) => (
              <button
                key={tab.id}
                id={`nav-tab-${tab.id}`}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 ${
                  activeTab === tab.id 
                  ? 'bg-amber-500 text-slate-950 shadow-md' 
                  : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Container Workspace */}
      <main id="app-primary-workspace" className="flex-grow max-w-7xl w-full mx-auto px-4 md:px-6 py-8 space-y-12">
        
        {/* Core Brief Banner */}
        <div id="brief-hero-overview" className="bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800/80 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1.5 text-left md:max-w-[65%]">
            <span className="text-[10px] uppercase font-mono bg-amber-500/10 border border-amber-500/20 text-amber-500 px-2 py-0.5 rounded font-extrabold tracking-widest leading-none">
              Zonal Project Overview
            </span>
            <h2 className="text-lg md:text-xl font-black text-slate-100 font-sans tracking-tight">Onboard General Compartment Ticket Vending Machine</h2>
            <p className="text-slate-400 text-xs leading-relaxed font-sans font-light">
              Indian passenger unreserved compartments account for over <strong>85%</strong> of physical train traveler volume. By integrating touchless digital ticketing inside unreserved coaches, we eradicate pre-boarding queues, alleviate staff terminal burdens, and unlock significant untapped revenue.
            </p>
          </div>

          {/* Key pilot stats quick card */}
          <div className="grid grid-cols-2 gap-3 min-w-[220px] bg-slate-950/40 p-3 rounded-lg border border-slate-800">
            <div>
              <span className="text-[9px] uppercase font-mono text-slate-500 leading-none">ANNUAL RECOVERY</span>
              <p className="text-slate-100 font-extrabold font-mono text-xs mt-0.5">₹10.95 Crore</p>
              <span className="text-[9px] text-emerald-400 font-semibold font-mono">100-Coach Target</span>
            </div>
            <div>
              <span className="text-[9px] uppercase font-mono text-slate-500 leading-none">PAYBACK SPEED</span>
              <p className="text-slate-100 font-extrabold font-mono text-xs mt-0.5">&lt; 5 Months</p>
              <span className="text-[9px] text-amber-500 font-semibold font-mono">Inferred from DPR</span>
            </div>
          </div>
        </div>

        {/* Dynamic Interactive Render Window */}
        <section id="dynamic-display-viewport">
          {activeTab === 'presentation' && (
            <div id="presentation-render-wrapper" className="space-y-4">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono pl-1 uppercase tracking-wider font-extrabold">
                <BookOpen className="w-4 h-4 text-amber-500" /> Interactive Pitch Presentation (Slides 1 - 14)
              </div>
              <SlideDeck />
            </div>
          )}

          {activeTab === 'simulator' && (
            <div id="simulator-tab-wrapper" className="space-y-4">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono pl-1 uppercase tracking-wider font-extrabold">
                <QrCode className="w-4 h-4 text-amber-500" /> Standalone Touchscreen Sandbox & Ticket Dispenser
              </div>
              <TicketSimulator />
            </div>
          )}

          {activeTab === 'roi' && (
            <div id="roi-tab-wrapper" className="space-y-4">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono pl-1 uppercase tracking-wider font-extrabold">
                <Calculator className="w-4 h-4 text-amber-500" /> Dynamic Return-On-Investment (ROI) Projection Tool
              </div>
              <ROICalculator />
            </div>
          )}

          {activeTab === 'kpis' && (
            <div id="kpi-tab-wrapper" className="space-y-4">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono pl-1 uppercase tracking-wider font-extrabold">
                <Activity className="w-4 h-4 text-emerald-500" /> Dynamic Telemetry Logstream & Compliance Monitor
              </div>
              <KPIDashboard />
            </div>
          )}
        </section>

        {/* Core Project Benefits highlight grid */}
        <section id="core-benefits-bento" className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-left flex flex-col justify-between hover:border-slate-700 transition-all">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-100 font-sans">Revenue Recovery</h4>
              <p className="text-xs text-slate-400 leading-normal font-sans font-light">
                Recovers unbooked ticket journeys from riders who bypass terminal booths due to severe wait-times, safely logging incremental passenger transactions inside classes.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-left flex flex-col justify-between hover:border-slate-700 transition-all">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-100 font-sans">Eradicates Terminals Congestion</h4>
              <p className="text-xs text-slate-400 leading-normal font-sans font-light">
                Reduces queues at physical station building tickets windows. General Class daily ticket commuters transact inside coaches seamlessly within 30 seconds.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-left flex flex-col justify-between hover:border-slate-700 transition-all">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-500 flex items-center justify-center">
                <Layers className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-100 font-sans">Route-Locked Analytics Grid</h4>
              <p className="text-xs text-slate-400 leading-normal font-sans font-light">
                Geofenced physical locks verify GPS train paths, avoiding pre-boarding ticket hoarding. CRIS telemetry systems secure precise zonal passenger statistics instantly.
              </p>
            </div>
          </div>
        </section>

        {/* Deliverables & Proposal Export Hub */}
        <section id="deliverables-export-hub" className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="text-left space-y-1">
              <span className="text-[10px] tracking-widest text-amber-500 font-extrabold uppercase font-mono block">OFFICIAL PROPOSAL DELIVERABLE</span>
              <h3 className="text-base font-black text-slate-100 flex items-center gap-2">
                <Download className="w-5 h-5 text-amber-500 font-bold" /> Executive Deliverable Export Hub
              </h3>
              <p className="text-xs text-slate-400 font-sans font-light">
                Generate and download physical, self-contained copies of this proposal, data, and presentation.
              </p>
            </div>
            <div className="text-[10px] bg-slate-950 px-2.5 py-1 rounded font-mono border border-slate-800 text-slate-500">
              SECURE SECRETS LOCAL CIPHER SHA-256
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Exporter Card 1: Executive Proposal Markdown */}
            <div className="bg-slate-950/60 border border-slate-800/80 p-5 rounded-xl hover:border-amber-500/30 transition-all text-left flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-amber-400 font-mono text-[10px] font-extrabold">
                  <FileText className="w-4 h-4 text-amber-500" /> MARKDOWN REPORT (.MD)
                </div>
                <h4 className="text-xs font-bold text-slate-200">Detailed SWR Executive Proposal Booklet</h4>
                <p className="text-[11px] text-slate-400 font-sans font-light leading-relaxed">
                  A high-fidelity 1500-word Markdown file outlining the business problem, operational flows, mechanical hardware design spec, and investment viability parameters.
                </p>
              </div>
              <button
                type="button"
                onClick={downloadExecutiveReport}
                className="w-full bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-200 active:scale-97 font-bold py-2 px-3 rounded text-xs transition-all flex items-center justify-center gap-1.5 border border-slate-800 cursor-pointer"
              >
                {reportSuccess ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-slate-950" /> Downloaded!
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" /> Download Proposal (.md)
                  </>
                )}
              </button>
            </div>

            {/* Exporter Card 2: Slide Deck Dataset CJS/JSON */}
            <div className="bg-slate-950/60 border border-slate-800/80 p-5 rounded-xl hover:border-amber-500/30 transition-all text-left flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-amber-400 font-mono text-[10px] font-extrabold">
                  <FileCode className="w-4 h-4 text-sky-500" /> JSON DATASET (.JSON)
                </div>
                <h4 className="text-xs font-bold text-slate-200">Raw Presentation Slides Dataset</h4>
                <p className="text-[11px] text-slate-400 font-sans font-light leading-relaxed">
                  Downloads the structured JSON model defining categories, figures, headers, and descriptions for all 14 presentation slides for immediate migration or archiving.
                </p>
              </div>
              <button
                type="button"
                onClick={downloadSlideDeckJSON}
                className="w-full bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-200 active:scale-97 font-bold py-2 px-3 rounded text-xs transition-all flex items-center justify-center gap-1.5 border border-slate-800 cursor-pointer"
              >
                {jsonSuccess ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-slate-950" /> Downloaded!
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" /> Download JSON Dataset
                  </>
                )}
              </button>
            </div>

            {/* Exporter Card 3: Standalone Printable Booklet */}
            <div className="bg-slate-950/60 border border-slate-800/80 p-5 rounded-xl hover:border-emerald-500/30 transition-all text-left flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-[10px] font-extrabold">
                  <Printer className="w-4 h-4 text-emerald-500" /> PRINT HANDOUT (.HTML)
                </div>
                <h4 className="text-xs font-bold text-slate-200">Printable HTML Presentation</h4>
                <p className="text-[11px] text-slate-400 font-sans font-light leading-relaxed">
                  Export a clean standalone presentation file. Open it locally and hit Print (Ctrl+P) to instantly save the entire slide deck onto formatted physical paper sheets or high-resolution PDF handouts.
                </p>
              </div>
              <button
                type="button"
                onClick={downloadPrintableHTMLHandout}
                className="w-full bg-slate-900 hover:bg-emerald-500 hover:text-slate-950 text-slate-200 active:scale-97 font-bold py-2 px-3 rounded text-xs transition-all flex items-center justify-center gap-1.5 border border-slate-800 cursor-pointer"
              >
                {htmlSuccess ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-slate-950" /> Downloaded!
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" /> Export HTML Handout
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick packaging guide for Mobile & Desktop apps */}
          <div className="mt-4 p-4 rounded-xl border border-slate-800/80 bg-slate-950/40 text-left space-y-3">
            <h4 className="text-xs font-bold text-slate-200 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              How to Download & Run as a Mobile / Desktop App
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] text-slate-400 leading-relaxed">
              <div className="space-y-2">
                <p className="font-semibold text-slate-300">📱 Mobile & Desktop Installation (PWA):</p>
                <p>
                  Because this application is designed as an offline-first single-page application (SPA), you can use it offline immediately. Just click the **Share** or **Install App** icon in your browser's address bar to save it to your home screen or desktop dock as a Native PWA.
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-slate-300">📦 Get Full Project Source Code:</p>
                <p>
                  You can download the entire workspace code instantly! Click the **Export to GitHub / ZIP** option located in the settings menu of the Google AI Studio builder interface, then compile and bundle it natively using <code className="text-slate-200 bg-slate-900 px-1 py-0.5 rounded font-mono">Tauri</code> or <code className="text-slate-200 bg-slate-900 px-1 py-0.5 rounded font-mono">Capacitor</code>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic FAQ Accordion segment */}
        <section id="faq-interactive-accordion" className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
          <div className="flex items-center gap-2 mb-6 text-left">
            <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-amber-500 shadow">
              <HelpCircle className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-100">OGCTVM Design & Implementation FAQs</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Understand operational security, off-grid battery sync, and integration standards</p>
            </div>
          </div>

          <div className="space-y-3.5 divide-y divide-slate-800/60">
            {FAQS.map((faq, index) => (
              <div key={index} id={`faq-item-${index}`} className="pt-3.5 first:pt-0">
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left font-semibold text-xs text-slate-200 hover:text-amber-400 flex justify-between items-center transition-all cursor-pointer"
                >
                  <span className="pr-4">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform font-bold ${openFaq === index ? 'rotate-180 text-amber-500' : ''}`} />
                </button>
                {openFaq === index && (
                  <div className="mt-2 text-xs text-slate-450 leading-relaxed font-light text-left pl-1 font-sans border-l-2 border-l-amber-505">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Corporate disclaimer & system reference footer */}
      <footer id="app-footer-bar" className="bg-slate-950 border-t border-slate-900 py-6 px-4 text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-500 font-mono">
          <p className="text-left font-sans font-light">
            © 2026 Ministry of Railways | Centre for Railway Information Systems (CRIS) | South Western Railway Division (UBL)
          </p>
          <div className="flex gap-4 items-center font-sans font-light">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-emerald-500" /> GPS Grounding: Locked
            </span>
            <span className="text-slate-600">|</span>
            <span>Version SF-4.2</span>
          </div>
        </div>
      </footer>
      
    </div>
  );
}
