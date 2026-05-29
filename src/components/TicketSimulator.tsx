/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Languages, 
  MapPin, 
  Users, 
  CheckCircle, 
  QrCode, 
  Printer, 
  RotateCcw, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  DollarSign 
} from 'lucide-react';

const STATIONS = [
  { id: 'SWR000', name: 'SSS Hubballi Jn (UBL)', distanceKm: 0, fareAdult: 5, route: 'Origin' },
  
  // 1. WEST LINE: Dharwad, Alnavar, Londa, Castle Rock, Londa-Belagavi, Vasco
  { id: 'SWR001', name: 'Dharwad (DWR)', distanceKm: 21, fareAdult: 30, route: 'West Line (Goa / Belagavi)' },
  { id: 'SWR002', name: 'Alnavar Jn (LWR)', distanceKm: 51, fareAdult: 45, route: 'West Line (Goa / Belagavi)' },
  { id: 'SWR003', name: 'Londa Jn (LD)', distanceKm: 91, fareAdult: 55, route: 'West Line (Goa / Belagavi)' },
  { id: 'SWR004', name: 'Castlerock (CLR)', distanceKm: 116, fareAdult: 60, route: 'West Line (Goa / Belagavi)' },
  { id: 'SWR005', name: 'Kulem (QLM)', distanceKm: 138, fareAdult: 65, route: 'West Line (Goa / Belagavi)' },
  { id: 'SWR006', name: 'Madgaon Jn (MAO)', distanceKm: 172, fareAdult: 75, route: 'West Line (Goa / Belagavi)' },
  { id: 'SWR007', name: 'Vasco Da Gama (VSG)', distanceKm: 202, fareAdult: 85, route: 'West Line (Goa / Belagavi)' },
  { id: 'SWR008', name: 'Belagavi (BGM)', distanceKm: 142, fareAdult: 70, route: 'West Line (Goa / Belagavi)' },
  { id: 'SWR009', name: 'Ghataprabha (GPB)', distanceKm: 200, fareAdult: 85, route: 'West Line (Goa / Belagavi)' },
  { id: 'SWR010', name: 'Miraj Jn (MRJ)', distanceKm: 279, fareAdult: 105, route: 'West Line (Goa / Belagavi)' },

  // 2. SOUTH LINE: Haveri, Harihar, Davangere, Arsikere, Tumakuru, Bengaluru, Mysuru
  { id: 'SWR011', name: 'Yalvigi (YLG)', distanceKm: 41, fareAdult: 35, route: 'South Line (Bengaluru / Mysuru)' },
  { id: 'SWR012', name: 'Haveri (HVR)', distanceKm: 75, fareAdult: 50, route: 'South Line (Bengaluru / Mysuru)' },
  { id: 'SWR013', name: 'Ranibennur (RNR)', distanceKm: 108, fareAdult: 60, route: 'South Line (Bengaluru / Mysuru)' },
  { id: 'SWR014', name: 'Harihar (HRR)', distanceKm: 131, fareAdult: 65, route: 'South Line (Bengaluru / Mysuru)' },
  { id: 'SWR015', name: 'Davangere (DVG)', distanceKm: 144, fareAdult: 70, route: 'South Line (Bengaluru / Mysuru)' },
  { id: 'SWR016', name: 'Birur Jn (RRB)', distanceKm: 259, fareAdult: 95, route: 'South Line (Bengaluru / Mysuru)' },
  { id: 'SWR017', name: 'Arsikere Jn (ASK)', distanceKm: 304, fareAdult: 110, route: 'South Line (Bengaluru / Mysuru)' },
  { id: 'SWR018', name: 'Tumakuru (TK)', distanceKm: 400, fareAdult: 130, route: 'South Line (Bengaluru / Mysuru)' },
  { id: 'SWR019', name: 'Yesvantpur Jn (YPR)', distanceKm: 464, fareAdult: 140, route: 'South Line (Bengaluru / Mysuru)' },
  { id: 'SWR020', name: 'KSR Bengaluru (SBC)', distanceKm: 470, fareAdult: 140, route: 'South Line (Bengaluru / Mysuru)' },
  { id: 'SWR021', name: 'Mysuru Jn (MYS)', distanceKm: 310, fareAdult: 110, route: 'South Line (Bengaluru / Mysuru)' },

  // 3. EAST LINE: Gadag, Koppal, Hosapete, Ballari, Guntakal
  { id: 'SWR022', name: 'Annigeri (NGR)', distanceKm: 35, fareAdult: 30, route: 'East Line (Ballari / Guntakal)' },
  { id: 'SWR023', name: 'Gadag Jn (GDG)', distanceKm: 58, fareAdult: 40, route: 'East Line (Ballari / Guntakal)' },
  { id: 'SWR024', name: 'Koppal (KBL)', distanceKm: 115, fareAdult: 60, route: 'East Line (Ballari / Guntakal)' },
  { id: 'SWR025', name: 'Hosapete Jn (HPT)', distanceKm: 143, fareAdult: 70, route: 'East Line (Ballari / Guntakal)' },
  { id: 'SWR026', name: 'Toranagallu (TNGL)', distanceKm: 175, fareAdult: 75, route: 'East Line (Ballari / Guntakal)' },
  { id: 'SWR027', name: 'Ballari Jn (BAY)', distanceKm: 208, fareAdult: 85, route: 'East Line (Ballari / Guntakal)' },
  { id: 'SWR028', name: 'Guntakal Jn (GTL)', distanceKm: 258, fareAdult: 95, route: 'East Line (Ballari / Guntakal)' },

  // 4. NORTH LINE: Hole Alur, Badami, Bagalkot, Almatti, Vijayapura, Solapur
  { id: 'SWR029', name: 'Hole Alur (HLAR)', distanceKm: 106, fareAdult: 60, route: 'North Line (Bagalkot / Solapur)' },
  { id: 'SWR030', name: 'Badami (BDM)', distanceKm: 125, fareAdult: 65, route: 'North Line (Bagalkot / Solapur)' },
  { id: 'SWR031', name: 'Bagalkot (BGK)', distanceKm: 151, fareAdult: 70, route: 'North Line (Bagalkot / Solapur)' },
  { id: 'SWR032', name: 'Almatti (LMT)', distanceKm: 186, fareAdult: 80, route: 'North Line (Bagalkot / Solapur)' },
  { id: 'SWR033', name: 'Vijayapura (BJP)', distanceKm: 249, fareAdult: 95, route: 'North Line (Bagalkot / Solapur)' },
  { id: 'SWR034', name: 'Solapur (SUR)', distanceKm: 359, fareAdult: 120, route: 'North Line (Bagalkot / Solapur)' }
];

const playSuccessBeep = () => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    
    const audioCtx = new AudioContextClass();
    const now = audioCtx.currentTime;

    // Pleasant terminal success double-beep
    // Tone 1: 900 Hz, short duration
    const oscillator1 = audioCtx.createOscillator();
    const gainNode1 = audioCtx.createGain();
    
    oscillator1.type = 'sine';
    oscillator1.frequency.setValueAtTime(900, now);
    gainNode1.gain.setValueAtTime(0.12, now);
    gainNode1.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    
    oscillator1.connect(gainNode1);
    gainNode1.connect(audioCtx.destination);
    
    oscillator1.start(now);
    oscillator1.stop(now + 0.15);

    // Tone 2: 1300 Hz, delayed slightly for a high-pitch success chime action
    const oscillator2 = audioCtx.createOscillator();
    const gainNode2 = audioCtx.createGain();
    
    oscillator2.type = 'sine';
    oscillator2.frequency.setValueAtTime(1300, now + 0.08);
    gainNode2.gain.setValueAtTime(0, now);
    gainNode2.gain.setValueAtTime(0.12, now + 0.08);
    gainNode2.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    
    oscillator2.connect(gainNode2);
    gainNode2.connect(audioCtx.destination);
    
    oscillator2.start(now + 0.08);
    oscillator2.stop(now + 0.25);
  } catch (error) {
    console.warn('Tactile audio feedback failed:', error);
  }
};

export default function TicketSimulator() {
  const [step, setStep] = useState<number>(1);
  const [lang, setLang] = useState<string>('English');
  const [source, setSource] = useState<string>('SSS Hubballi Jn (UBL)');
  const [dest, setDest] = useState<string>('');
  const [selectedRouteFilter, setSelectedRouteFilter] = useState<string>('All Lines');
  const [printStatus, setPrintStatus] = useState<'idle' | 'success'>('idle');
  const [adultCount, setAdultCount] = useState<number>(1);
  const [childCount, setChildCount] = useState<number>(0);
  const [ticketClass, setTicketClass] = useState<string>('General Unreserved (II)');
  const [payMethod, setPayMethod] = useState<'UPI' | 'Card' | 'Cash'>('UPI');
  const [isProcessingPay, setIsProcessingPay] = useState<boolean>(false);
  const [isPrinted, setIsPrinted] = useState<boolean>(false);
  const [isPrinting, setIsPrinting] = useState<boolean>(false);
  const [ticketNum, setTicketNum] = useState<string>('');

  const activeDest = STATIONS.find(s => s.name === dest);
  const calculatedFare = activeDest 
    ? (activeDest.fareAdult * adultCount) + (Math.floor(activeDest.fareAdult * 0.5) * childCount)
    : 30;

  useEffect(() => {
    // Generate a secure ticket unreserved number
    if (step === 1 && !ticketNum) {
      setTicketNum('SZ' + Math.floor(100000 + Math.random() * 900000));
    }
  }, [step, ticketNum]);

  const resetSimulator = () => {
    setStep(1);
    setDest('');
    setSelectedRouteFilter('All Lines');
    setPrintStatus('idle');
    setAdultCount(1);
    setChildCount(0);
    setIsProcessingPay(false);
    setIsPrinted(false);
    setIsPrinting(false);
    setTicketNum('SZ' + Math.floor(100000 + Math.random() * 900000));
  };

  const handlePayment = () => {
    setIsProcessingPay(true);
    setTimeout(() => {
      setIsProcessingPay(false);
      setStep(6);
      setIsPrinting(true);
      playSuccessBeep();
      setTimeout(() => {
        setIsPrinting(false);
        setIsPrinted(true);
      }, 2500);
    }, 2000);
  };

  const getStepHeader = () => {
    switch(step) {
      case 1: return { title: 'SELECT LANGUAGE', subtitle: 'भाषा चुनें / ಭಾಷೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ' };
      case 2: return { title: 'CHOOSE DESTINATION', subtitle: 'Onboard Route-Locked Upcoming Stops Only' };
      case 3: return { title: 'PASSENGER QUANTITY', subtitle: 'Select ticket class & passenger details' };
      case 4: return { title: 'CONFIRM TRIP FARE', subtitle: 'Review second-class passenger fare breakdown' };
      case 5: return { title: 'SELECT PAYMENT', subtitle: 'Touchless secure UPI or Card payment modules' };
      case 6: return { title: 'PRINTING TICKET', subtitle: 'Generating UTS and IR secure cryptographic ticket' };
      default: return { title: 'OGCTVM Active', subtitle: 'Touchscreen self service' };
    }
  };

  const header = getStepHeader();

  return (
    <div id="ogctvm-simulator-container" className="flex flex-col lg:flex-row gap-6 w-full max-w-5xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      {/* Left side: The Hardware Frame Mimic */}
      <div id="sim-hardware-bezel" className="w-full lg:w-[60%] bg-slate-950 p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800 relative">
        {/* Hardware details top */}
        <div className="flex justify-between items-center text-xs text-slate-500 font-mono mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>OGCTVM UNIT #SWR-UBL-102</span>
          </div>
          <div className="flex items-center gap-1">
            <span>GPS: ACTIVE (PROXIMITY: EN ROUTE)</span>
          </div>
        </div>

        {/* Display monitor inside screen boundary */}
        <div id="sim-touchscreen" className="bg-slate-900 rounded-xl border border-slate-700 p-6 flex-grow flex flex-col justify-between min-h-[420px] shadow-inner relative overflow-hidden">
          {/* Top segment banner */}
          <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
            <div>
              <p className="text-[10px] tracking-widest text-emerald-500 font-bold uppercase font-mono">SOUTH WESTERN RAILWAY</p>
              <h4 className="text-[15px] font-bold text-slate-100 font-sans">{header.title}</h4>
            </div>
            <div className="text-right font-mono bg-slate-950/50 py-1 px-2.5 rounded text-[11px] text-amber-500 font-bold">
              UTS FARE: ₹{calculatedFare}
            </div>
          </div>

          {/* Interactive Screen Dynamic Body */}
          <div className="flex-grow py-5 flex flex-col justify-center">
            {step === 1 && (
              <div id="lang-selection-layout" className="grid grid-cols-2 gap-3.5">
                {[
                  { label: 'English', native: 'English' },
                  { label: 'Hindi', native: 'हिन्दी' },
                  { label: 'Kannada', native: 'ಕನ್ನಡ' },
                  { label: 'Telugu', native: 'తెలుగు' },
                  { label: 'Tamil', native: 'தமிழ்' },
                  { label: 'Marathi', native: 'मराठी' }
                ].map((item) => (
                  <button
                    key={item.label}
                    id={`lang-btn-${item.label.toLowerCase()}`}
                    type="button"
                    onClick={() => {
                      setLang(item.label);
                      setStep(2);
                    }}
                    className={`p-4 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                      lang === item.label 
                      ? 'border-amber-500 bg-amber-500/10 text-amber-500 shadow-md font-bold' 
                      : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700 hover:bg-slate-950'
                    }`}
                  >
                    <span className="text-sm font-sans font-medium">{item.label}</span>
                    <span className="text-xs text-slate-500 font-mono mt-0.5">{item.native}</span>
                  </button>
                ))}
              </div>
            )}

            {step === 2 && (
              <div id="destination-selection-layout" className="flex flex-col gap-3">
                <div className="bg-slate-950/80 rounded-lg p-2 border border-slate-800 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500">FROM CURRENT STATION:</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-0.5">
                    <MapPin className="w-3.5 h-3.5" /> {source}
                  </span>
                </div>

                {/* Multidirectional Route Selector Tabs */}
                <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-thin">
                  {['All Lines', 'West Line (Goa / Belagavi)', 'South Line (Bengaluru / Mysuru)', 'East Line (Ballari / Guntakal)', 'North Line (Bagalkot / Solapur)'].map((filterName) => {
                    const isSelected = selectedRouteFilter === filterName;
                    const shortLabel = filterName.split(' (')[0];
                    return (
                      <button
                        key={filterName}
                        type="button"
                        onClick={() => setSelectedRouteFilter(filterName)}
                        className={`px-2 py-0.5 text-[10px] rounded font-mono shrink-0 transition-all cursor-pointer ${
                          isSelected 
                          ? 'bg-amber-505 bg-amber-500 text-slate-950 font-bold' 
                          : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {shortLabel}
                      </button>
                    );
                  })}
                </div>

                <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono px-1 flex justify-between">
                  <span>SELECT DESTINATION</span>
                  <span className="text-amber-500">{selectedRouteFilter.split(' (')[0]}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 max-h-[160px] overflow-y-auto pr-1">
                  {STATIONS.filter(s => s.name !== source && (selectedRouteFilter === 'All Lines' || s.route === selectedRouteFilter)).map((station) => (
                    <button
                      key={station.id}
                      id={`station-btn-${station.id}`}
                      type="button"
                      onClick={() => {
                        setDest(station.name);
                        setStep(3);
                      }}
                      className={`p-2 text-left rounded-lg border text-xs transition-all cursor-pointer ${
                        dest === station.name 
                        ? 'border-amber-500 bg-amber-500/10 text-amber-400 font-semibold' 
                        : 'border-slate-800 bg-slate-950/50 text-slate-300 hover:border-slate-700 hover:bg-slate-950'
                      }`}
                    >
                      <div className="font-semibold text-slate-100 flex justify-between items-center gap-1">
                        <span className="truncate">{station.name.split(' (')[0]}</span>
                        <span className="text-[9px] bg-slate-950 px-1 py-0.5 rounded text-amber-500 font-mono scale-[0.85] origin-right shrink-0">{station.distanceKm} km</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono mt-0.5">₹{station.fareAdult} Basic II Fare</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div id="passenger-config-layout" className="flex flex-col gap-4">
                <div className="bg-slate-950/30 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-300 font-medium">Ticket Type:</span>
                  <span className="text-xs font-bold font-mono text-amber-500 bg-amber-500/5 px-2.5 py-1 rounded border border-amber-500/10">
                    {ticketClass}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Adults */}
                  <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                    <p className="text-xs text-slate-400 font-medium font-sans mb-2 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-amber-500" /> Adults
                    </p>
                    <div className="flex gap-1.5 justify-around">
                      {[1, 2, 3, 4].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setAdultCount(num)}
                          className={`w-8 h-8 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                            adultCount === num 
                            ? 'bg-amber-500 text-slate-950' 
                            : 'bg-slate-900 border border-slate-700 text-slate-300 hover:border-slate-500'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Children */}
                  <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                    <p className="text-xs text-slate-400 font-medium font-sans mb-2 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-sky-500" /> Children (Half Fare)
                    </p>
                    <div className="flex gap-1.5 justify-around">
                      {[0, 1, 2, 3].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setChildCount(num)}
                          className={`w-8 h-8 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                            childCount === num 
                            ? 'bg-sky-500 text-slate-950' 
                            : 'bg-slate-900 border border-slate-700 text-slate-300 hover:border-slate-500'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  id="confirm-pax-btn"
                  onClick={() => setStep(4)}
                  className="w-full mt-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-emerald-950/40"
                >
                  <span>Confirm Passengers</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {step === 4 && (
              <div id="trip-confirmation-layout" className="flex flex-col gap-3">
                <div className="bg-slate-950/70 rounded-xl p-4 border border-slate-800 text-xs">
                  <div className="grid grid-cols-2 gap-y-2 font-mono">
                    <span className="text-slate-500 font-sans">ORIGIN:</span>
                    <span className="text-slate-200 text-right font-sans font-semibold">{source}</span>
                    
                    <span className="text-slate-500 font-sans">DESTINATION:</span>
                    <span className="text-amber-500 text-right font-sans font-semibold">{dest}</span>
                    
                    <span className="text-slate-500 font-sans">TRAVELLERS:</span>
                    <span className="text-slate-200 text-right font-sans font-mono font-semibold">
                      {adultCount} Adult{adultCount > 1 && 's'} {childCount > 0 && `, ${childCount} Child(ren)`}
                    </span>

                    <span className="text-slate-500 font-sans">CLASS:</span>
                    <span className="text-sky-400 text-right font-sans font-semibold">CLASS-II UNRESERVED</span>

                    <div className="col-span-2 border-t border-slate-800 my-1 pt-2 flex justify-between font-sans">
                      <span className="text-slate-400 font-bold">Total Fare Price:</span>
                      <span className="text-xl font-mono font-extrabold text-emerald-400">₹{calculatedFare}.00</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="flex-1 bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200 py-3 rounded-xl flex items-center justify-center gap-1 transition-all cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    type="button"
                    id="goto-payment-btn"
                    onClick={() => setStep(5)}
                    className="flex-[2] bg-amber-500 text-slate-950 hover:bg-amber-400 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-amber-950/20"
                  >
                    <span>Proceed to Pay</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 5 && (
              <div id="payment-selection-layout" className="flex flex-col gap-4 text-center items-center">
                <div className="flex gap-2 w-full">
                  {[
                    { id: 'UPI', label: 'BHIM UPI QR Code', icon: QrCode },
                    { id: 'Card', label: 'Debit/Credit Tap', icon: DollarSign },
                  ].map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPayMethod(method.id as 'UPI' | 'Card' | 'Cash')}
                      className={`flex-1 py-3 px-2 rounded-xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                        payMethod === method.id 
                        ? 'border-amber-500 bg-amber-500/10 text-amber-500' 
                        : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <method.icon className="w-5 h-5 text-amber-500" />
                      <span className="text-[11px] font-sans font-semibold">{method.label}</span>
                    </button>
                  ))}
                </div>

                {payMethod === 'UPI' && (
                  <div className="bg-slate-950/90 rounded-xl p-4 border border-slate-800 flex flex-col items-center justify-center w-full max-w-[280px] shadow-lg">
                    {isProcessingPay ? (
                      <div className="py-8 flex flex-col items-center gap-3">
                        <div className="w-10 h-10 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin"></div>
                        <p className="text-xs text-slate-400 font-mono">Validating UPI Handshake...</p>
                      </div>
                    ) : (
                      <>
                        <div className="bg-white p-3 rounded-lg mb-2 shadow-inner relative">
                          <div className="w-32 h-32 flex items-center justify-center bg-slate-100 text-slate-900 font-mono text-center flex-col border border-slate-300">
                            {/* Visual QR Simulator */}
                            <div className="grid grid-cols-5 gap-1.5 w-24 h-24 p-1">
                              {Array.from({ length: 25 }).map((_, i) => (
                                <div 
                                  key={i} 
                                  className={`rounded-sm ${(i % 3 === 0 || i % 7 === 1 || i < 5 || i > 20) ? 'bg-slate-950' : 'bg-transparent'}`}
                                ></div>
                              ))}
                            </div>
                            <span className="text-[9px] font-bold tracking-tight text-slate-400">BHIM UPI</span>
                          </div>
                        </div>
                        <p className="text-[11px] text-emerald-400 font-mono font-bold">UPI Amount: ₹{calculatedFare}.00</p>
                        <p className="text-[10px] text-slate-500 mt-1">Scan QR from Paytm, GPay, PhonePe</p>

                        <button
                          type="button"
                          id="mock-payment-btn"
                          onClick={handlePayment}
                          className="mt-3.5 w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 rounded-lg text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <Check className="w-3.5 h-3.5" /> Simulate Scan Payment
                        </button>
                      </>
                    )}
                  </div>
                )}

                {payMethod !== 'UPI' && (
                  <div className="bg-slate-950/70 rounded-xl p-6 border border-slate-800 text-center w-full max-w-[280px]">
                    <p className="text-slate-400 text-xs mb-4">Please hold your Card or Smart Phone near the tapping NFC reader below the screen.</p>
                    <button
                      type="button"
                      onClick={handlePayment}
                      className="bg-sky-600 hover:bg-sky-500 text-white font-bold py-2 px-4 rounded-lg text-xs tracking-wide transition-all cursor-pointer"
                    >
                      Simulate Tap Action
                    </button>
                  </div>
                )}
              </div>
            )}

            {step === 6 && (
              <div id="printing-simulation-layout" className="flex flex-col items-center justify-center text-center py-4">
                {isPrinting ? (
                  <div className="flex flex-col items-center justify-center gap-4">
                    <div className="w-12 h-12 bg-amber-500/10 border border-amber-500 text-amber-500 rounded-full flex items-center justify-center animate-bounce">
                      <Printer className="w-6 h-6" />
                    </div>
                    <div className="text-sm font-semibold text-slate-200">Processing Ticket Sheet Output...</div>
                    <div className="w-48 bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                      <div className="bg-gradient-to-r from-amber-500 to-emerald-500 h-full w-full animate-progress rounded-full"></div>
                    </div>
                    <p className="text-[10px] font-mono text-slate-500">Do not obstruct thermal printer slot.</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-3 w-full">
                    <div className="w-10 h-10 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-semibold text-slate-100 uppercase font-sans">Payment Approved & Dispensed!</p>
                    <p className="text-[11px] text-slate-400 max-w-[240px]">The thermal ticket has been processed. Try printing or download receipt on the right panel.</p>

                    <button
                      type="button"
                      onClick={resetSimulator}
                      className="mt-2.5 inline-flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs py-2 px-3 rounded-lg transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Book Another Voyage
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom hardware touch row */}
          <div className="border-t border-slate-800 pt-3 flex justify-between items-center text-[11px] text-slate-500 font-mono">
            <span>LANGUAGE: {lang}</span>
            <span>CLASS II UNRESERVED ONLY</span>
          </div>
        </div>
      </div>

      {/* Right side: Printed physical ticket sheet output panel */}
      <div id="sim-dispenser-output-panel" className="w-full lg:w-[40%] bg-slate-900/60 p-6 flex flex-col justify-between">
        <div className="border-b border-slate-800 pb-3 mb-4">
          <h4 className="text-sm font-semibold text-slate-300 font-sans">OGCTVM PHYSICAL TICKET DISPENSER</h4>
          <p className="text-[11px] text-slate-500 font-mono mt-0.5">Simulated physical cutout for on-train audit</p>
        </div>

        {/* Dynamic Ticket Outflow */}
        <div className="flex-grow flex items-center justify-center py-4 bg-slate-950 rounded-xl p-4 border border-slate-800 min-h-[300px]">
          {isPrinting ? (
            <div className="text-center font-mono text-xs text-slate-500 flex flex-col items-center gap-2">
              <span className="animate-pulse">PRINTER ENGAGED...</span>
              <div className="w-12 h-6 bg-amber-500/20 animate-pulse border-y border-dashed border-amber-500/40"></div>
            </div>
          ) : isPrinted ? (
            /* Sleek classic Indian General Ticket template on cream paper background */
            <div id="printed-indian-unreserved-ticket" className="w-full max-w-[240px] bg-amber-50 text-slate-900 border-2 border-slate-300 rounded p-4 font-mono shadow-xl relative overflow-hidden text-left flex flex-col justify-between text-[11px] font-medium leading-none whitespace-pre-line border-t-8 border-t-amber-400">
              <div className="absolute top-1 right-2 text-[8px] text-slate-400 border border-slate-300 px-1 rounded-sm uppercase font-bold">UTS-IR</div>
              
              <div className="text-center border-b border-dashed border-slate-400 pb-1.5 mb-2 flex flex-col">
                <span className="text-xs font-bold leading-tight uppercase font-sans text-slate-800">SOUTH WESTERN RAILWAY</span>
                <span className="text-[8px] text-slate-500 tracking-wider">ONBOARD COMPARTMENT VENDING MACHINE</span>
              </div>

              <div className="space-y-1.5 font-bold">
                <div className="flex justify-between text-[9px] text-slate-500">
                  <span>PNR ID: {ticketNum}</span>
                  <span>COACH: OGCTVM-07</span>
                </div>
                
                <div className="border-y border-slate-300 py-1 flex flex-col my-1">
                  <span className="text-[9px] text-slate-400 uppercase leading-snug">STATION FROM:</span>
                  <span className="text-xs font-black">{source}</span>
                  <span className="text-[9px] text-slate-400 uppercase leading-snug mt-1">STATION TO:</span>
                  <span className="text-xs font-black text-rose-800">{dest || 'N/A'}</span>
                </div>

                <div className="grid grid-cols-2 gap-1 text-[9px]">
                  <div>
                    <span className="text-slate-500">CLASS:</span><br/>
                    <span className="text-black font-semibold uppercase font-sans">SECOND CLASS (II)</span>
                  </div>
                  <div>
                    <span className="text-slate-500">TRAVEL TYPE:</span><br/>
                    <span className="text-black font-semibold uppercase font-sans">ORDINARY</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1 text-[9px] pt-1 border-t border-dashed border-slate-300">
                  <div>
                    <span className="text-slate-500">PASSENGERS:</span><br/>
                    <span>{adultCount} Adult (A) / {childCount} Child (C)</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500">FARE ID:</span><br/>
                    <span className="font-bold text-emerald-800">₹{calculatedFare}.00 PAID</span>
                  </div>
                </div>

                <div className="border-t border-slate-300 pt-1.5 mt-2 text-[8px] text-slate-400 flex justify-between">
                  <span>DATE: 29-05-2026</span>
                  <span>UTS GEOFENCE SYSTEM</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center p-4">
              <Printer className="w-10 h-10 text-slate-700 mx-auto mb-2" />
              <p className="text-xs text-slate-500 font-mono">Ticket sheet output empty.</p>
              <p className="text-[10px] text-slate-600 font-sans mt-1">Complete steps 1 to 5 to print physical travel layout.</p>
            </div>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800 flex flex-col gap-2">
          {isPrinted ? (
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  setPrintStatus('success');
                  setTimeout(() => setPrintStatus('idle'), 4000);
                }}
                className={`w-full py-2 rounded-lg font-semibold text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  printStatus === 'success'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                }`}
              >
                {printStatus === 'success' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-white" /> Printed Successfully!
                  </>
                ) : (
                  <>
                    <Printer className="w-3.5 h-3.5" /> Direct Hardcopy Print
                  </>
                )}
              </button>
              {printStatus === 'success' && (
                <p className="text-[10px] font-mono text-emerald-400 text-center animate-pulse">
                  Hardcopy queue: dispatched PNR {ticketNum} to default server printer.
                </p>
              )}
            </div>
          ) : (
            <div className="text-center py-2 text-[10px] uppercase font-mono tracking-widest text-slate-500">
              Awaiting simulated ticketing feed...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
