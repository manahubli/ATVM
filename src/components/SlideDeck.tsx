/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { SLIDES_DATA } from '../slidesData';
import { Slide } from '../types';
import TicketSimulator from './TicketSimulator';
import ROICalculator from './ROICalculator';
import KPIDashboard from './KPIDashboard';
import { 
  Play, 
  Pause, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight,
  Monitor, 
  Compass, 
  Users, 
  BadgeAlert, 
  Server, 
  Check, 
  Calendar,
  Layers,
  ChevronUp,
  ChevronDown,
  TrendingUp,
  Coins
} from 'lucide-react';

export default function SlideDeck() {
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showPresenterNotes, setShowPresenterNotes] = useState<boolean>(false);
  const [revenueScenario, setRevenueScenario] = useState<'conservative' | 'moderate' | 'aggressive'>('moderate');

  const activeSlide = SLIDES_DATA[activeSlideIndex];

  // Slideshow auto-play effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveSlideIndex((prev) => (prev + 1) % SLIDES_DATA.length);
      }, 7000); // 7 seconds per slide
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const goToPrev = () => {
    setActiveSlideIndex((prev) => (prev === 0 ? SLIDES_DATA.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setActiveSlideIndex((prev) => (prev === SLIDES_DATA.length - 1 ? 0 : prev + 1));
  };

  // Helper renderer details for lists and visuals depending on layout
  const renderSlideVisualContent = (slide: Slide) => {
    switch (slide.id) {
      case 'why-it-matters':
        return (
          <div id="slide-why-it-matters-cards" className="grid grid-cols-1 md:grid-cols-2 gap-4 my-auto">
            {[
              { title: 'Long queues', desc: 'Passengers lose time at physical ticket counters before departure, sometimes missing trains.', color: 'border-l-amber-500' },
              { title: 'Ticketless travel', desc: 'Severe train station crowding and last-minute boarding lead to unbooked unreserved journeys.', color: 'border-l-rose-500' },
              { title: 'Revenue leakage', desc: 'Manual ticket-checking staff cannot recover fares from every passenger due to extreme crowding.', color: 'border-l-emerald-500' },
              { title: 'Rural gaps', desc: 'Smaller, rural station counters often have limited hours or sparse ticketing infrastructure.', color: 'border-l-sky-500' }
            ].map((card, idx) => (
              <div key={idx} className={`bg-white rounded-xl p-4 shadow-sm border-l-4 ${card.color} hover:shadow-md transition-all text-left`}>
                <h5 className="font-sans font-bold text-slate-900 text-[15px]">{card.title}</h5>
                <p className="text-xs text-slate-500 mt-1.5 leading-snug">{card.desc}</p>
              </div>
            ))}
          </div>
        );

      case 'passenger-flow':
        return (
          <div id="slide-passenger-flow-embed" className="space-y-4 w-full">
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3.5 text-center text-xs text-amber-700 font-medium">
              💡 <strong>INTERACTIVE SIMULATION ACTIVE:</strong> Go through the six-step passenger journey below!
            </div>
            <TicketSimulator />
          </div>
        );

      case 'coach-system-loop':
        return (
          <div id="slide-coach-system-diagram" className="flex flex-col md:flex-row gap-5 items-center justify-center my-auto">
            {/* Styled interactive SVG Architecture flow diagram */}
            <div className="w-full max-w-[320px] bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
              <h5 className="text-[11px] font-mono tracking-widest text-slate-400 font-bold uppercase pb-2 border-b border-slate-905">INTEGRATION LAYERS</h5>
              
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold font-mono text-xs">A</div>
                <div className="text-left font-sans">
                  <span className="text-xs font-bold text-slate-200 block">Coach Machine</span>
                  <span className="text-[10px] text-slate-500 font-mono">Touchscreen, printer, GPS/SIM</span>
                </div>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold font-mono text-xs">B</div>
                <div className="text-left font-sans">
                  <span className="text-xs font-bold text-slate-200 block">Secure Connectivity</span>
                  <span className="text-[10px] text-slate-500 font-mono">4G/5G, RailNet portal gateway</span>
                </div>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-sky-500/10 text-sky-500 flex items-center justify-center font-bold font-mono text-xs">C</div>
                <div className="text-left font-sans">
                  <span className="text-xs font-bold text-slate-200 block">CRIS Server Core</span>
                  <span className="text-[10px] text-slate-500 font-mono">UTS live database verification</span>
                </div>
              </div>
            </div>

            <div className="w-full max-w-[280px] bg-slate-950 p-5 rounded-2xl border border-slate-800 text-left font-sans space-y-3">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest leading-none block">TELEMETRY LOOP</span>
              <h5 className="text-sm font-bold text-slate-200">Database Synchronization</h5>
              <p className="text-xs text-slate-400 leading-normal">
                Every ticket sold on a transit run compiles into a trace. Offline caching queues keep operations transparent in tunnels and deep forest gradients, bulk-syncing with UTS platforms when network restores.
              </p>
            </div>
          </div>
        );

      case 'machine-view':
        return (
          <div id="slide-machine-specs" className="grid grid-cols-2 md:grid-cols-3 gap-3.5 my-auto">
            {[
              { title: '15" Touchscreen', desc: 'Indestructible high-impact layout, quick service response, dustproof IP54 bezel.' },
              { title: 'Thermal Printer', desc: 'No ink ribbon required, 80mm heavy-duty ticket paper feed with auto-cutter.' },
              { title: 'QR/Barcode Scanner', desc: 'Wide-angle lens scanner for cash-free UPI receipts and verification.' },
              { title: 'GPS + Dual SIM', desc: 'Sub-meter navigation geofencing with redundancy across 2 cellular networks.' },
              { title: 'Battery Backup', desc: 'Provides uninterrupted transaction cycles during sudden train power spikes.' },
              { title: 'Tamper Detection', desc: 'Automated lock alarms with live alerts sent directly to Zonal headquarters.' }
            ].map((spec, itemIdx) => (
              <div key={itemIdx} className="bg-white rounded-xl p-3 shadow-sm border border-slate-100 text-left">
                <span className="text-[9px] uppercase font-mono tracking-widest font-extrabold text-amber-600 block mb-1">HARDWARE MODULE</span>
                <h5 className="text-xs font-bold text-slate-950 font-sans">{spec.title}</h5>
                <p className="text-[10px] text-slate-500 font-sans mt-1 leading-snug">{spec.desc}</p>
              </div>
            ))}
          </div>
        );

      case 'coach-context':
        return (
          <div id="slide-coach-context-cards" className="grid grid-cols-2 gap-4 my-auto">
            {[
              { id: '01', title: 'Crowded Standing Area', desc: 'Bold touchscreen targets with oversized touchzones, clear step indicators, and vocal acoustic guidance.' },
              { id: '02', title: 'Language Diversity', desc: 'Multi-lingual localized translation matrices (Hindi, English, Kannada, Telugu, Tamil, Marathi) to support diverse commuters.' },
              { id: '03', title: 'Patchy Network', desc: 'Intelligent clientside database storage. Ticket orders cue offline, and print instantly.' },
              { id: '04', title: 'Power Fluctuations', desc: 'Dual-phase continuous UPS power protection resists coach coupling currents and diesel startup spikes.' }
            ].map((ctx) => (
              <div key={ctx.id} className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-left shadow-sm hover:shadow-md transition-all">
                <span className="text-sm font-black font-sans text-amber-600 block">{ctx.id}</span>
                <h5 className="text-xs font-bold text-slate-900 mt-1 font-sans">{ctx.title}</h5>
                <p className="text-[11px] text-slate-500 font-sans mt-1 leading-snug">{ctx.desc}</p>
              </div>
            ))}
          </div>
        );

      case 'pilot-economics':
        return (
          <div id="slide-roi-calculator-embed" className="space-y-4 w-full">
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3.5 text-center text-xs text-amber-700 font-medium">
              📊 <strong>INTERACTIVE ROI CALCULATOR:</strong> Slide variables below to model custom capital recovery!
            </div>
            <ROICalculator />
          </div>
        );

      case 'pilot-economics':
        return (
          <div id="slide-roi-calculator-embed" className="space-y-4 w-full">
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3.5 text-center text-xs text-amber-700 font-medium">
              📊 <strong>INTERACTIVE ROI CALCULATOR:</strong> Slide variables below to model custom capital recovery!
            </div>
            <ROICalculator />
          </div>
        );

      case 'revenue-projections': {
        const scenarioDetails = {
          conservative: {
            title: 'Conservative Projection (Lowest Risk, High Confidence)',
            total: '₹4.89 Crore / Yr',
            totalSub: 'Annual Value Added across 100 Coaches',
            factors: [
              {
                title: 'Ticketless Fare Recovery',
                desc: 'Converting persistent unreserved ticketless commuters into legitimate fare-paying riders directly inside the compartment.',
                metric: '₹4.38 Crore',
                calc: '20 riders/coach/day @ ₹60 average fare',
                color: 'border-l-amber-500'
              },
              {
                title: 'Counter Staffing Optimization',
                desc: 'Alleviating station queue loads by transferring peak unreserved traffic onto automated self-ticketing terminals.',
                metric: '₹15.00 Lakh',
                calc: 'Offloading 10% peak demands to reallocate labor',
                color: 'border-l-rose-500'
              },
              {
                title: 'Impulse Travel Stimulus',
                desc: 'Prompting effortless, friction-free local spontaneous trips due to immediate, zero-hassle cash-free ticket availability.',
                metric: '₹36.00 Lakh',
                calc: '4% trip growth (6 passenger hops/coach/day @ ₹25)',
                color: 'border-l-emerald-500'
              }
            ]
          },
          moderate: {
            title: 'Moderate Projection (Realistic Baseline Operational Target)',
            total: '₹12.02 Crore / Yr',
            totalSub: 'Annual Value Added across 100 Coaches',
            factors: [
              {
                title: 'Ticketless Fare Recovery',
                desc: 'Converting persistent unreserved ticketless commuters into legitimate fare-paying riders directly inside the compartment.',
                metric: '₹10.95 Crore',
                calc: '50 riders/coach/day @ ₹60 average fare',
                color: 'border-l-amber-500'
              },
              {
                title: 'Counter Staffing Optimization',
                desc: 'Alleviating station queue loads by transferring peak unreserved traffic onto automated self-ticketing terminals.',
                metric: '₹35.00 Lakh',
                calc: 'Offloading 20% peak demands to reallocate labor',
                color: 'border-l-rose-500'
              },
              {
                title: 'Impulse Travel Stimulus',
                desc: 'Prompting effortless, friction-free local spontaneous trips due to immediate, zero-hassle cash-free ticket availability.',
                metric: '₹72.00 Lakh',
                calc: '8% trip growth (12 passenger hops/coach/day @ ₹25)',
                color: 'border-l-emerald-500'
              }
            ]
          },
          aggressive: {
            title: 'Aggressive Projection (Full Engagement & Active Awareness)',
            total: '₹19.47 Crore / Yr',
            totalSub: 'Annual Value Added across 100 Coaches',
            factors: [
              {
                title: 'Ticketless Fare Recovery',
                desc: 'Converting persistent unreserved ticketless commuters into legitimate fare-paying riders directly inside the compartment.',
                metric: '₹17.52 Crore',
                calc: '80 riders/coach/day @ ₹60 average fare',
                color: 'border-l-amber-500'
              },
              {
                title: 'Counter Staffing Optimization',
                desc: 'Alleviating station queue loads by transferring peak unreserved traffic onto automated self-ticketing terminals.',
                metric: '₹60.00 Lakh',
                calc: 'Offloading 35% peak demands to reallocate labor',
                color: 'border-l-rose-500'
              },
              {
                title: 'Impulse Travel Stimulus',
                desc: 'Prompting effortless, friction-free local spontaneous trips due to immediate, zero-hassle cash-free ticket availability.',
                metric: '₹1.35 Crore',
                calc: '15% trip growth (22 passenger hops/coach/day @ ₹25)',
                color: 'border-l-emerald-500'
              }
            ]
          }
        }[revenueScenario];

        return (
          <div id="slide-revenue-projections-layout" className="flex flex-col gap-4.5 w-full">
            {/* Control Toggle Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-900 border border-slate-800 rounded-xl py-2 px-3.5 gap-2 text-left">
              <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                SELECT PROJECTION SCENARIO
              </span>
              <div className="flex bg-slate-950 p-0.5 rounded-lg border border-slate-800">
                {(['conservative', 'moderate', 'aggressive'] as const).map((scen) => (
                  <button
                    key={scen}
                    type="button"
                    onClick={() => setRevenueScenario(scen)}
                    className={`px-3 py-1 text-[10px] font-mono rounded font-bold uppercase transition-all cursor-pointer ${
                      revenueScenario === scen
                        ? 'bg-amber-500 text-slate-950 shadow'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {scen}
                  </button>
                ))}
              </div>
            </div>

            {/* Big Summary Card */}
            <div className="bg-slate-900 rounded-xl border border-slate-800 p-4.5 text-left relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none"></div>
              <div>
                <span className="text-[9px] font-mono bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded font-extrabold uppercase">
                  TOTAL VALUE REALIZED
                </span>
                <h4 className="text-xl md:text-2xl font-serif font-black text-slate-100 tracking-tight mt-1">
                  {scenarioDetails.total}
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5 font-sans font-light">
                  {scenarioDetails.totalSub}
                </p>
              </div>
              <div className="flex items-center gap-2.5 bg-slate-950/80 p-2.5 rounded-lg border border-slate-800 shrink-0">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                  <TrendingUp className="w-4.5 h-4.5" />
                </div>
                <div className="text-left font-sans">
                  <span className="text-[11px] font-bold text-slate-200 block">Fast Payback Period</span>
                  <span className="text-[9px] text-slate-500 font-mono">Capex covered within 5 months</span>
                </div>
              </div>
            </div>

            {/* Three key factor cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {scenarioDetails.factors.map((factor, idx) => (
                <div key={idx} className={`bg-white rounded-xl p-3.5 shadow-sm border-l-4 ${factor.color} text-left flex flex-col justify-between space-y-3 hover:shadow-md transition-all`}>
                  <div className="space-y-1">
                    <span className="text-[8px] uppercase font-mono tracking-widest font-extrabold text-amber-600 block">FACTOR {idx + 1}</span>
                    <h5 className="font-sans font-extrabold text-slate-950 text-xs uppercase tracking-wide leading-tight">{factor.title}</h5>
                    <p className="text-[10px] text-slate-500 font-sans leading-normal">{factor.desc}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-base font-mono font-black text-slate-950 block">{factor.metric}</span>
                    <span className="text-[8.5px] text-amber-600 font-mono font-bold block mt-0.5 uppercase leading-none">{factor.calc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'route-intelligence':
        return (
          <div id="slide-route-locked-cards" className="grid grid-cols-1 md:grid-cols-3 gap-4 my-auto text-left">
            {[
              { icon: Compass, title: 'GPS Telemetry', desc: 'Active continuous satellite locking prevents tickets from being purchased for unpassed routes or unauthorized directions.' },
              { icon: BadgeAlert, title: 'Geofenced UI', desc: 'Station options dynamically gray out. Only upcoming stations present as options, avoiding pre-boarding hoarding.' },
              { icon: Server, title: 'CRIS Integration', desc: 'Each transaction generates immediate secure synchronization tags, completely aligning with central booking systems.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center">
                  <item.icon className="w-5 h-5" />
                </div>
                <h5 className="text-sm font-bold text-slate-100 font-sans">{item.title}</h5>
                <p className="text-xs text-slate-400 leading-snug">{item.desc}</p>
              </div>
            ))}
          </div>
        );

      case 'risk-controls':
        return (
          <div id="slide-risks-table" className="border border-slate-200/80 rounded-xl bg-white p-4 my-auto">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] uppercase font-mono tracking-wider font-extrabold text-slate-400">
                    <th className="py-2 pr-4 font-bold">Identified Risk Area</th>
                    <th className="py-2 font-bold font-sans">Operational Mitigation Protocol</th>
                    <th className="py-2 text-right font-bold">Threat Index</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-sans text-slate-600">
                  {[
                    { risk: 'Vandalism / Theft', mit: 'Impact-resistant polycarbonate screens, reinforced steel lockers, alarm triggers.', threat: 'High' },
                    { risk: 'Spotty GSM Connectivity', mit: 'Local encrypted database caching with queued async synchronization.', threat: 'Medium' },
                    { risk: 'Locomotive Power Loss', mit: 'Continuous internal battery system + automatic voltage suppressors.', threat: 'Low' },
                    { risk: 'Ticket Hoarding / Fraud', mit: 'GPS route lock prevents off-train booking; limited ticket counts per operation.', threat: 'Medium' },
                    { risk: 'Lack of Passenger Awareness', mit: 'Localized voice prompts, multi-lingual screens, printed instructions.', threat: 'Low' }
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="py-2.5 pr-4 font-semibold text-slate-900">{row.risk}</td>
                      <td className="py-2.5">{row.mit}</td>
                      <td className="py-2.5 text-right font-mono">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          row.threat === 'High' ? 'bg-rose-50 border border-rose-100 text-rose-600' :
                          row.threat === 'Medium' ? 'bg-amber-50 border border-amber-100 text-amber-600' :
                          'bg-emerald-50 border border-emerald-100 text-emerald-600'
                        }`}>{row.threat}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'kpi-dashboard':
        return (
          <div id="slide-kpi-embed" className="space-y-4 w-full">
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3.5 text-center text-xs text-amber-700 font-medium font-sans">
              📈 <strong>LIVE FIELD TELEMETRY FEED:</strong> Simulate offline transactions using the buttons below!
            </div>
            <KPIDashboard />
          </div>
        );

      case 'benefits':
        return (
          <div id="slide-benefits-grid" className="grid grid-cols-1 md:grid-cols-2 gap-4 my-auto text-left">
            {[
              { id: 'Passengers', desc: 'Eliminates counters stress, support local language voice prompts, cashless payments.' },
              { id: 'Railways Core', desc: 'Maximum collection auditability, lowers cash handling leakages, secure CRIS logs.' },
              { id: 'Station Staff', desc: 'Decreased counter terminal crowding, cleaner work focus, easier booking logistics.' },
              { id: 'Digital Ecosystem', desc: 'Propels mobile payment penetration (BHIM UPI) throughout tier-3 & tier-4 districts.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-100 rounded-xl p-4 space-y-2 hover:shadow-md transition-all">
                <h5 className="text-sm font-bold text-slate-950 flex items-center gap-1.5 font-sans">
                  <Check className="w-4 h-4 text-emerald-600" /> {item.id}
                </h5>
                <p className="text-xs text-slate-500 leading-snug">{item.desc}</p>
              </div>
            ))}
          </div>
        );

      case 'implementation-scale':
        return (
          <div id="slide-implementation-timeline" className="flex flex-col md:flex-row gap-4 items-stretch my-auto font-sans">
            {[
              { phase: 'Phase 1', title: 'Pilot Project', time: '6 Months', desc: 'Prototype validation, 100 select train general coaches, operational review & refinement.' },
              { phase: 'Phase 2', title: 'Limited Deployment', time: '12 Months', desc: 'Broaden to key routes, staff tutorials, regional passenger awareness posters.' },
              { phase: 'Phase 3', title: 'Full Scale Out', time: '24 Months', desc: 'Railway-wide rollout across all unreserved compartments, integrated Big Data analytical grids.' }
            ].map((p, idx) => (
              <div key={idx} className="flex-1 bg-slate-950 border border-slate-850 p-5 rounded-2xl flex flex-col justify-between space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-amber-400 uppercase leading-none block">{p.phase}</span>
                  <h5 className="text-sm font-bold text-slate-200">{p.title}</h5>
                  <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1 mt-1 font-semibold">
                    <Calendar className="w-3.5 h-3.5" /> Timeline: {p.time}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed pt-3 border-t border-slate-900">{p.desc}</p>
              </div>
            ))}
          </div>
        );

      case 'decision-ask':
        return (
          <div id="slide-decision-list" className="bg-slate-950 p-6 rounded-2xl border border-slate-800 my-auto text-left flex flex-col justify-between">
            <h5 className="text-xs uppercase font-mono tracking-wider font-extrabold text-amber-500 mb-4 pb-2 border-b border-slate-900">PILOT SANCTION STEPS</h5>
            <ol className="space-y-4 text-xs text-slate-300 font-sans">
              <li className="flex gap-3">
                <span className="w-5 h-5 shrink-0 rounded-full bg-slate-900 border border-slate-700 text-[10px] font-mono font-bold text-amber-500 flex items-center justify-center">1</span>
                <div>
                  <strong className="text-slate-100 block font-sans">Select Pilot Train Corridors</strong>
                  Establish the initial list of 100 General Compartment coaches across highly dense routes like Mysore-Bangalore local routes.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="w-5 h-5 shrink-0 rounded-full bg-slate-900 border border-slate-700 text-[10px] font-mono font-bold text-amber-500 flex items-center justify-center">2</span>
                <div>
                  <strong className="text-slate-100 block font-sans">Freeze CRIS/UTS Integration Designs</strong>
                  Secure formal software api validation benchmarks with existing Centre for Railway Information Systems nodes.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="w-5 h-5 shrink-0 rounded-full bg-slate-900 border border-slate-700 text-[10px] font-mono font-bold text-amber-500 flex items-center justify-center">3</span>
                <div>
                  <strong className="text-slate-100 block font-sans">Procure Rugged Hardware Units</strong>
                  Launch formal tender quotes validating physical casing tolerances, thermal printing lifespan, and battery benchmarks.
                </div>
              </li>
            </ol>
            <div id="slide-decision-alert" className="mt-5 p-3.5 rounded bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-400 leading-normal font-sans font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              Recommended Next Step: Sanction 100-coach pilot with monthly KPI phase audits.
            </div>
          </div>
        );

      default:
        return (
          <div className="flex items-center justify-center py-10 my-auto">
            {/* Standard presentation visual graphic representation */}
            <div id="default-visual-graphic" className="relative p-6 bg-slate-50 border border-slate-100 rounded-2xl text-slate-800 text-center max-w-[360px] shadow-lg">
              <Layers className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h5 className="font-bold text-sm text-slate-900 font-sans">Indian Train Onboard Ticket Access</h5>
              <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed font-sans">
                Moving unreserved ticket purchasing inside physical coaches decreases train counters congestion dramatically while bringing revenue back onto standard logs.
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div id="slideshow-experience-layout" className="flex flex-col lg:flex-row min-h-[580px] bg-slate-950 text-slate-200 rounded-3xl overflow-hidden border border-slate-800 shadow-3xl">
      {/* Navigation Left index list */}
      <div id="slide-navigation-sidebar" className="w-full lg:w-[260px] bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-800 p-4 shrink-0 flex flex-col justify-between max-h-[600px] lg:max-h-[760px] overflow-y-auto">
        <div className="space-y-4">
          <div className="pb-3 border-b border-slate-800">
            <h3 className="text-xs tracking-widest text-slate-400 font-extrabold font-mono uppercase">PRESENTATION INDEX</h3>
            <p className="text-[10px] text-slate-500 font-mono mt-0.5">OGCTVM PROPOSAL DECK</p>
          </div>

          <div className="space-y-1 max-h-[300px] lg:max-h-[520px] overflow-y-auto pr-1">
            {SLIDES_DATA.map((slide, idx) => (
              <button
                key={slide.id}
                id={`sidebar-slide-btn-${slide.id}`}
                type="button"
                onClick={() => {
                  setActiveSlideIndex(idx);
                  setIsPlaying(false);
                }}
                className={`w-full text-left px-2.5 py-2 rounded-lg text-xs leading-none transition-all cursor-pointer flex items-center gap-2.5 ${
                  idx === activeSlideIndex 
                  ? 'bg-amber-500 text-slate-950 font-bold' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <span className="font-mono text-[10px]">{slide.number}</span>
                <span className="truncate font-sans">{slide.category}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Playback Controls Sidebar Bottom */}
        <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-sans font-semibold">
          <div className="flex gap-2.5">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              type="button"
              className="px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-100 transition-all flex items-center gap-1 cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-500 animate-pulse" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
            </button>
          </div>
          <span className="font-mono text-[10px] text-slate-500">
            SLIDE {activeSlideIndex + 1} / {SLIDES_DATA.length}
          </span>
        </div>
      </div>

      {/* Main Slide Screen Container */}
      <div id="slide-main-canvas" className="flex-grow flex flex-col justify-between p-6 md:p-10 relative bg-slate-950 min-h-[480px]">
        
        {/* Top Header of slide */}
        <div className="flex justify-between items-start border-b border-slate-800/40 pb-4 mb-6">
          <div className="text-left">
            <span className="text-[10px] tracking-widest text-amber-500 font-extrabold uppercase font-mono">{activeSlide.category}</span>
            <h2 className="text-xl md:text-2xl font-black text-slate-50 font-serif leading-tight mt-1">{activeSlide.title}</h2>
            {activeSlide.subtitle && (
              <p className="text-xs md:text-sm text-slate-400 mt-1 leading-snug font-sans">{activeSlide.subtitle}</p>
            )}
          </div>
          <div className="text-right font-mono text-[11px] text-slate-500 uppercase font-bold shrink-0 pl-4">
            SECTION {activeSlide.number}
          </div>
        </div>

        {/* Core Slide Content */}
        <div className="flex-grow flex flex-col lg:flex-row gap-8 items-stretch mb-8">
          
          {/* Text/Content Sidebar Description */}
          <div id="slide-text-summary" className="w-full lg:w-[35%] flex flex-col justify-center text-left text-xs text-slate-400 leading-relaxed font-sans border-b lg:border-b-0 lg:border-r border-slate-850 pb-6 lg:pb-0 lg:pr-8 font-light">
            <p>{activeSlide.content}</p>
            
            {/* Embedded interactive indicator */}
            {(activeSlide.id === 'passenger-flow' || activeSlide.id === 'pilot-economics' || activeSlide.id === 'kpi-dashboard') ? (
              <div className="mt-4 p-3 rounded-lg bg-emerald-950/20 border border-emerald-900/30 text-emerald-400 font-sans font-medium">
                ⚡ Scroll inside this slide sheet to interact with the physical modules and tweak indicators live!
              </div>
            ) : null}
          </div>

          {/* Interactive illustration / graphics viewport */}
          <div id="slide-graphics-viewport" className="w-full lg:w-[65%] flex flex-col justify-center">
            {renderSlideVisualContent(activeSlide)}
          </div>
        </div>

        {/* Bottom Bar: Action & Footer Detail */}
        <div className="border-t border-slate-800/40 pt-4 mt-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-500 font-mono">
          <div className="text-left font-semibold">
            {activeSlide.caption || 'Onboard Ticket Vending Machine DPR'}
          </div>
          
          {/* Previous & Next actions inside slide display */}
          <div className="flex gap-2 self-end">
            <button
              onClick={goToPrev}
              type="button"
              className="p-1.5 rounded bg-slate-900/80 hover:bg-slate-800 border border-slate-800 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-slate-300" />
            </button>
            <button
              onClick={goToNext}
              type="button"
              className="p-1.5 rounded bg-slate-900/80 hover:bg-slate-800 border border-slate-800 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </button>
          </div>
        </div>

        {/* Presenter Notes Collapsible Section */}
        <div className="mt-6 border-t border-slate-800 pt-3 text-left">
          <button
            type="button"
            onClick={() => setShowPresenterNotes(!showPresenterNotes)}
            className="flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-slate-500 hover:text-slate-300 font-bold uppercase cursor-pointer"
          >
            <span>Presenter Notes</span>
            {showPresenterNotes ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
          </button>

          {showPresenterNotes && (
            <div className="mt-2.5 p-3.5 rounded bg-slate-950/60 border border-slate-900 text-[11px] text-slate-400 font-sans leading-relaxed">
              {activeSlide.id === 'intro' && 'Open the deck with Indian unreserved volume metrics (85% absolute volume). Ground the deck on why shifting access onboard solves queuing and leakage.'}
              {activeSlide.id === 'why-it-matters' && 'Address SWR counters congestion. Note how late boarding leads to forced ticketless journeys, leaking about 10-15% unrecovered fares per compartment.'}
              {activeSlide.id === 'passenger-flow' && 'Note the offline capabilities block during step-by-step unreserved ticket simulation.'}
              {activeSlide.id === 'coach-system-loop' && 'Review connectivity. Explain how GPRS network handshakes communicate back to central CRIS servers, and cache during blackouts.'}
              {activeSlide.id === 'machine-view' && 'Review the solid mechanical bezel. Rugged hardware keeps operations safe against Indian heat and dust conditions.'}
              {activeSlide.id === 'coach-context' && 'Emphasize the audio prompt speakers and large buttons designed specifically for senior citizens and diverse dialects.'}
              {activeSlide.id === 'pilot-economics' && 'Present the financial parameters. Payback on a 100-coach pilot occurs in less than 5 months when capturing even minor ticketless travel.'}
              {activeSlide.id === 'revenue-projections' && 'Review the multi-factor revenue drivers. Accentuate three distinct channels: uncaptured ticketless passenger recovery, station counter staffing reallocations, and cash-free micro impulse trips.'}
              {activeSlide.id === 'route-intelligence' && 'Stress route geo-locking. GPS prevents ticket hoarding for distant zones, locking to en-route trains.'}
              {activeSlide.id === 'risk-controls' && 'Highlight security physical alarms. Solid IP54 casings prevent easy vandalism.'}
              {activeSlide.id === 'kpi-dashboard' && 'Demonstrate executive dashboard KPIs. Highlight the live system health logs keeping zonal railways in complete touch with trains.'}
              {activeSlide.id === 'benefits' && 'Summarize the win-win outcome. Passengers save travel boarding stress; railways gain absolute transaction transparency.'}
              {activeSlide.id === 'implementation-scale' && 'Highlight phases. 6-months pilot gathers unreserved traveler feedback, scaling to nationwide corridors.'}
              {activeSlide.id === 'decision-ask' && 'Present the operational query to the General Manager. Request authority to launch the 100-coach trial corridor.'}
              {activeSlide.id === 'swr-vision' && 'Finalize with SWR vision. Digitizing passenger compartments models Indian transport excellence.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
