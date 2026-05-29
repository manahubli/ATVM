/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Activity, 
  WifiOff, 
  Battery, 
  Terminal, 
  Settings, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCcw, 
  UserCheck, 
  TrendingUp, 
  Wifi, 
  Cpu 
} from 'lucide-react';

interface TrainLog {
  id: string;
  time: string;
  trainName: string;
  coachId: string;
  action: string;
  status: 'SUCCESS' | 'WARNING' | 'SYNCING' | 'OFFLINE_QUEUE';
}

const INITIAL_LOGS: TrainLog[] = [
  { id: '1', time: '10:50:22', trainName: 'SWR Hubballi Pass. (56913)', coachId: 'OGC-03', action: 'Issued Adult ticket to Alnavar, ₹45 paid', status: 'SUCCESS' },
  { id: '2', time: '10:50:45', trainName: 'Rani Chennamma Exp (16589)', coachId: 'OGC-01', action: 'Issued Child ticket to Dharwad, ₹15 paid', status: 'SUCCESS' },
  { id: '3', time: '10:51:10', trainName: 'Siddhaganga Exp (12726)', coachId: 'OGC-04', action: 'Low network: Enqueued 2 ticket sync payloads', status: 'OFFLINE_QUEUE' },
  { id: '4', time: '10:51:50', trainName: 'Golgumbaz Exp (16535)', coachId: 'OGC-02', action: 'Hourly hardware self-test checklist OK', status: 'SUCCESS' },
];

export default function KPIDashboard() {
  const [logs, setLogs] = useState<TrainLog[]>(INITIAL_LOGS);
  const [networkState, setNetworkState] = useState<'ONLINE' | 'OFFLINE' | 'BATTERY'>('ONLINE');
  const [uptimePct, setUptimePct] = useState<number>(98.4);
  const [ticketlessReduction, setTicketlessReduction] = useState<number>(42);
  const [revenueIncrease, setRevenueIncrease] = useState<number>(26.8);
  const [digitalSplit, setDigitalSplit] = useState<number>(75);
  const [passSat, setPassSat] = useState<number>(92);

  // Dynamic live logging simulation
  useEffect(() => {
    const trains = [
      'SWR Hubballi Pass. (56913)', 
      'Rani Chennamma Exp (16589)', 
      'Siddhaganga Exp (12726)', 
      'Golgumbaz Exp (16535)', 
      'Vasco Bangalore Exp (17310)',
      'Hubli Mysuru Exp (16214)'
    ];
    const stationsList = ['Dharwad', 'Londa Jn', 'Belagavi', 'Alnavar', 'Castlerock', 'Vasco Da Gama', 'Mysuru Jn', 'KSR Bengaluru'];
    
    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      const randomTrain = trains[Math.floor(Math.random() * trains.length)];
      const coachNum = `OGC-0${Math.floor(Math.random() * 6) + 1}`;
      
      let actionStr = '';
      let logStatus: 'SUCCESS' | 'WARNING' | 'SYNCING' | 'OFFLINE_QUEUE' = 'SUCCESS';
      
      if (networkState === 'OFFLINE') {
        const amt = [30, 45, 60, 75, 110][Math.floor(Math.random() * 5)];
        actionStr = `Offline Mode: Kept in Sync queue - Issued Ticket to ${stationsList[Math.floor(Math.random() * stationsList.length)]}, ₹${amt} cash`;
        logStatus = 'OFFLINE_QUEUE';
      } else if (networkState === 'BATTERY') {
        actionStr = `Power Fluctuation Registered: Battery backup active (charge: 88%)`;
        logStatus = 'WARNING';
      } else {
        const rand = Math.random();
        if (rand < 0.75) {
          const amt = [30, 45, 60, 75, 110][Math.floor(Math.random() * 5)];
          actionStr = `Issued Ticket to ${stationsList[Math.floor(Math.random() * stationsList.length)]}, ₹${amt} paid via QR`;
          logStatus = 'SUCCESS';
        } else if (rand < 0.9) {
          actionStr = `UTS/CRIS sync complete for enqueued offline entries`;
          logStatus = 'SYNCING';
        } else {
          actionStr = `GPS sync: Lock validated for current GPS transit boundary`;
          logStatus = 'SUCCESS';
        }
      }

      const newLog: TrainLog = {
        id: Math.random().toString(),
        time: timeStr,
        trainName: randomTrain,
        coachId: coachNum,
        action: actionStr,
        status: logStatus
      };

      setLogs(prev => [newLog, ...prev.slice(0, 15)]);

      // Mutate stats slowly to show life
      if (networkState === 'ONLINE') {
        setUptimePct(prev => Math.min(99.9, Math.max(97.8, prev + (Math.random() * 0.1 - 0.05))));
        setRevenueIncrease(prev => Math.min(35.0, Math.max(22.0, prev + (Math.random() * 0.2 - 0.1))));
        setTicketlessReduction(prev => Math.min(48.0, Math.max(38.0, prev + (Math.random() * 0.2 - 0.1))));
      } else if (networkState === 'OFFLINE') {
        setUptimePct(prev => Math.max(91.2, prev - 0.1));
      }
    }, 4500);

    return () => clearInterval(interval);
  }, [networkState]);

  return (
    <div id="kpi-dashboard-wrapper" className="bg-slate-900 border border-slate-805 rounded-xl p-5 shadow-2xl space-y-6 w-full max-w-5xl mx-auto text-left">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
        <div>
          <h4 className="text-md font-bold text-slate-100 flex items-center gap-2 font-sans">
            <Activity className="w-5 h-5 text-emerald-400 animate-pulse" /> Live Telemetry & Field KPIs Control Room
          </h4>
          <p className="text-xs text-slate-500 mt-0.5 font-sans">Real-time simulation showing actual data synchronization between trains and UTS servers</p>
        </div>
        
        {/* Toggle Controls for simulating failure modes */}
        <div className="flex gap-2 bg-slate-950 p-1.5 rounded-lg border border-slate-800 self-start">
          <button
            type="button"
            onClick={() => {
              setNetworkState('ONLINE');
              setUptimePct(98.4);
            }}
            className={`px-3 py-1 text-xs rounded transition-all cursor-pointer font-sans font-semibold flex items-center gap-1 ${
              networkState === 'ONLINE' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Wifi className="w-3.5 h-3.5" /> All Online
          </button>
          
          <button
            type="button"
            onClick={() => setNetworkState('OFFLINE')}
            className={`px-3 py-1 text-xs rounded transition-all cursor-pointer font-sans font-semibold flex items-center gap-1 ${
              networkState === 'OFFLINE' ? 'bg-amber-600 text-white animate-pulse' : 'text-slate-400 hover:text-white'
            }`}
          >
            <WifiOff className="w-3.5 h-3.5" /> Patchy Signal
          </button>
          
          <button
            type="button"
            onClick={() => setNetworkState('BATTERY')}
            className={`px-3 py-1 text-xs rounded transition-all cursor-pointer font-sans font-semibold flex items-center gap-1 ${
              networkState === 'BATTERY' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Battery className="w-3.5 h-3.5" /> Power Loss
          </button>
        </div>
      </div>

      {/* Slide 10 Targets Gauge Display Grid */}
      <div id="dashboard-gauges-grid" className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Metric 1 */}
        <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-center flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">Ticketless Travel</span>
          <p className="text-3xl font-black text-amber-500 font-sans mt-2">{ticketlessReduction.toFixed(0)}%</p>
          <span className="text-[10px] text-slate-400 mt-2 font-semibold">Total Reduction</span>
          <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-amber-500 h-full transition-all duration-500" style={{ width: `${ticketlessReduction}%` }}></div>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-center flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">Revenue Gain</span>
          <p className="text-3xl font-black text-emerald-400 font-sans mt-2">+{revenueIncrease.toFixed(1)}%</p>
          <span className="text-[10px] text-slate-400 mt-2 font-semibold">Zonal Increase</span>
          <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-emerald-500 h-full transition-all duration-500" style={{ width: `${revenueIncrease * 2.5}%` }}></div>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-center flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">Passenger Sat.</span>
          <p className="text-3xl font-black text-sky-400 font-sans mt-2">{passSat}%</p>
          <span className="text-[10px] text-slate-400 mt-2 font-semibold">Satisfaction Metric</span>
          <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-sky-400 h-full transition-all duration-500" style={{ width: `${passSat}%` }}></div>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-center flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">Digital Split</span>
          <p className="text-3xl font-black text-rose-400 font-sans mt-2">{digitalSplit}%</p>
          <span className="text-[10px] text-slate-400 mt-2 font-semibold">UPI/Card vs Cash</span>
          <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-rose-400 h-full transition-all duration-500" style={{ width: `${digitalSplit}%` }}></div>
          </div>
        </div>

        {/* Metric 5 */}
        <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-center flex flex-col justify-between col-span-2 lg:col-span-1">
          <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">Machine Uptime</span>
          <p className="text-3xl font-black text-emerald-400 font-sans mt-2">{uptimePct.toFixed(1)}%</p>
          <span className="text-[10px] text-slate-400 mt-2 font-semibold">Hardware Availability</span>
          <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-emerald-400 h-full transition-all duration-500" style={{ width: `${uptimePct}%` }}></div>
          </div>
        </div>
      </div>

      {/* Terminal Grid Output */}
      <div className="bg-slate-950 rounded-xl border border-slate-800 p-4">
        <div className="flex justify-between items-center text-xs font-mono mb-3 text-slate-400">
          <span className="flex items-center gap-1.5 uppercase font-bold">
            <Terminal className="w-4 h-4 text-emerald-500 animate-pulse" /> LIVE TELEMETRY LOGSTREAM
          </span>
          <span className="text-[10px]">
            GPS Bounding Box: IN-KA Route Active
          </span>
        </div>

        <div className="max-h-[160px] overflow-y-auto space-y-2 pr-1 font-mono text-[11px] leading-relaxed select-text">
          {logs.map((log) => (
            <div key={log.id} className="flex justify-between items-center bg-slate-900/40 px-3 py-1.5 rounded border border-slate-900 hover:border-slate-800 transition-all">
              <div className="flex items-center gap-2">
                <span className="text-slate-500 font-bold">{log.time}</span>
                <span className="text-slate-400 font-bold">{log.trainName}</span>
                <span className="text-amber-500 font-semibold bg-amber-500/5 border border-amber-500/10 px-1 rounded text-[9px]">{log.coachId}</span>
                <span className="text-slate-200">{log.action}</span>
              </div>
              <div className="pl-4">
                {log.status === 'SUCCESS' && <span className="text-emerald-400 font-bold text-[9px] bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">ONLINE SYNC</span>}
                {log.status === 'OFFLINE_QUEUE' && <span className="text-amber-500 font-bold text-[9px] bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded animate-pulse">OFFLINE ENQUEUED</span>}
                {log.status === 'WARNING' && <span className="text-rose-500 font-bold text-[9px] bg-rose-500/10 border border-rose-500/20 px-1.5 py-0.5 rounded">BATTERY</span>}
                {log.status === 'SYNCING' && <span className="text-sky-400 font-bold text-[9px] bg-sky-500/10 border border-sky-500/20 px-1.5 py-0.5 rounded">CRIS FLUSH</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Status Alert message about failure testing */}
      {networkState === 'OFFLINE' && (
        <div className="bg-amber-950/20 border border-amber-900/40 p-3 rounded-lg flex items-start gap-2.5 text-xs text-amber-300">
          <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
          <div>
            <span className="font-bold uppercase block mb-0.5">Offline Guardrails Simulated (Slide 6 / Slide 9)</span>
            As cellular networks fluctuate within rural train routes, the OGCTVM caches transactions client-side using a cryptographically signed queue, then flushes synchronized tickets safely to CRIS UTS servers as soon as 4G/GPRS signal restores.
          </div>
        </div>
      )}

      {networkState === 'BATTERY' && (
        <div className="bg-rose-950/20 border border-rose-900/40 p-3 rounded-lg flex items-start gap-2.5 text-xs text-rose-300">
          <Cpu className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
          <div>
            <span className="font-bold uppercase block mb-0.5">Power Stability Failsafes (Slide 6 / Slide 9)</span>
            Locomotive engine transitions and minor coach decoupling can experience electrical spikes. The onboard hardware houses a internal battery backup module, preventing software state resets during momentary overhead line or train engine power losses.
          </div>
        </div>
      )}
    </div>
  );
}
