/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ROIConfig } from '../types';
import { IndianRupee, ShieldAlert, BadgePercent, Sparkles, TrendingUp, Info } from 'lucide-react';

export default function ROICalculator() {
  const [config, setConfig] = useState<ROIConfig>({
    coachesCount: 100,
    ticketsSoldPerCoachDaily: 50,
    averageFare: 60,
    capexPerMachine: 250000, // Rs 2.5 Lakhs
    annualOpexPerMachine: 30000 // Rs 30k
  });

  // Calculations
  const totalCapex = config.coachesCount * config.capexPerMachine;
  const totalAnnualOpex = config.coachesCount * config.annualOpexPerMachine;
  const dailyRevenue = config.coachesCount * config.ticketsSoldPerCoachDaily * config.averageFare;
  const annualGrossRevenue = dailyRevenue * 365;
  const netAnnualRevenue = annualGrossRevenue - totalAnnualOpex;
  const paybackMonths = netAnnualRevenue > 0 ? (totalCapex / netAnnualRevenue) * 12 : 999;
  const roiPercentage = totalCapex > 0 ? (netAnnualRevenue / totalCapex) * 100 : 0;

  // Formatting Rupees into Lakhs/Crores
  const formatRupees = (amount: number) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2)} Cr`;
    } else if (amount >= 100000) {
      return `₹${(amount / 10000).toFixed(1)} Lakh`;
    } else {
      return `₹${amount.toLocaleString('en-IN')}`;
    }
  };

  return (
    <div id="roi-calculator-container" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-8 w-full max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h4 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-500" /> Interactive Pilot ROI Estimator
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">Adjust sliders below to simulate financial feasibility models directly derived from IR data</p>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-1 text-xs text-emerald-400 font-mono font-semibold flex items-center gap-1.5 self-start">
          <Sparkles className="w-3.5 h-3.5" /> Simple Payback Index: {paybackMonths < 12 ? `${paybackMonths.toFixed(1)} Months` : `${(paybackMonths / 12).toFixed(1)} Years`}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Sliders Controls */}
        <div className="space-y-6 lg:col-span-6 bg-slate-950/40 p-5 rounded-xl border border-slate-800/80">
          <h5 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-4">Operational Inputs</h5>
          
          {/* Slider 1: Coaches count */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">COACH PILOT VOLUME:</span>
              <span className="text-amber-500 font-bold">{config.coachesCount} Coaches</span>
            </div>
            <input
              type="range"
              min="10"
              max="1000"
              step="10"
              value={config.coachesCount}
              onChange={(e) => setConfig({ ...config, coachesCount: Number(e.target.value) })}
              className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-600 font-mono">
              <span>10 TRAINS</span>
              <span>1000 TRAINS</span>
            </div>
          </div>

          {/* Slider 2: Daily tickets sold per coach */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">DAILY TICKETS RECOVERED / COACH:</span>
              <span className="text-amber-500 font-bold">{config.ticketsSoldPerCoachDaily} pax/day</span>
            </div>
            <input
              type="range"
              min="5"
              max="200"
              step="5"
              value={config.ticketsSoldPerCoachDaily}
              onChange={(e) => setConfig({ ...config, ticketsSoldPerCoachDaily: Number(e.target.value) })}
              className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-600 font-mono">
              <span>5 TICKETS</span>
              <span>200 TICKETS</span>
            </div>
          </div>

          {/* Slider 3: Average Ticket Price */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">AVERAGE FARE CHARGE (CLASS-II):</span>
              <span className="text-amber-500 font-bold">₹{config.averageFare}</span>
            </div>
            <input
              type="range"
              min="10"
              max="150"
              step="5"
              value={config.averageFare}
              onChange={(e) => setConfig({ ...config, averageFare: Number(e.target.value) })}
              className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-600 font-mono">
              <span>₹10 ORDINARY</span>
              <span>₹150 FAST/SUBURBAN</span>
            </div>
          </div>

          <h5 className="text-xs uppercase font-bold tracking-wider text-slate-400 pt-3 border-t border-slate-800/80 mb-4">Hardware Cost Assumptions</h5>

          <div className="grid grid-cols-2 gap-4">
            {/* Capex input */}
            <div className="space-y-1.5">
              <label className="text-[10px] tracking-wider font-mono text-slate-500 uppercase">Per-Unit Capex (Rs):</label>
              <div className="relative">
                <input
                  type="number"
                  value={config.capexPerMachine}
                  onChange={(e) => setConfig({ ...config, capexPerMachine: Number(e.target.value) })}
                  className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>
            </div>

            {/* Opex input */}
            <div className="space-y-1.5">
              <label className="text-[10px] tracking-wider font-mono text-slate-500 uppercase">Annual Maintenance (Rs):</label>
              <div className="relative">
                <input
                  type="number"
                  value={config.annualOpexPerMachine}
                  onChange={(e) => setConfig({ ...config, annualOpexPerMachine: Number(e.target.value) })}
                  className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: KPI Cards Outputs */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          <div className="grid grid-cols-2 gap-4">
            {/* Indicator 1: Total Capex */}
            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/60 flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-wider">PROJECT CAPEX</span>
                <p className="text-lg md:text-xl font-extrabold text-slate-200 font-mono mt-1">{formatRupees(totalCapex)}</p>
              </div>
              <p className="text-[10px] text-slate-500 mt-2 font-sans border-t border-slate-900 pt-1.5 flex items-center gap-1">
                <Info className="w-3 h-3 text-slate-500" /> Procurement and secure casing
              </p>
            </div>

            {/* Indicator 2: Annual Recurring Maintenance */}
            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/60 flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-wider">ANNUAL OPEX</span>
                <p className="text-lg md:text-xl font-extrabold text-rose-400 font-mono mt-1">{formatRupees(totalAnnualOpex)}</p>
              </div>
              <p className="text-[10px] text-slate-500 mt-2 font-sans border-t border-slate-900 pt-1.5 flex items-center gap-1">
                <Info className="w-3 h-3 text-slate-500" /> AMC, cellular connection, spares
              </p>
            </div>

            {/* Indicator 3: Net Revenue Increase */}
            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/60 flex flex-col justify-between col-span-2">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-wider">ADDITIONAL ANNUAL NET REVENUE</span>
                  <p className="text-2xl md:text-3xl font-black text-emerald-400 font-mono mt-1">{formatRupees(netAnnualRevenue)}</p>
                </div>
                <div className="w-10 h-10 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400">
                  <IndianRupee className="w-5 h-5" />
                </div>
              </div>
              <p className="text-[11px] text-emerald-500/80 mt-3 font-sans border-t border-slate-900 pt-2">
                Equivalent to recovering <strong className="text-emerald-400">{config.ticketsSoldPerCoachDaily * 365 * config.coachesCount}</strong> lost fares annually through onboard micro-vending access.
              </p>
            </div>
          </div>

          {/* Visual Return Performance Ratio */}
          <div className="bg-emerald-950/20 rounded-xl p-4 border border-emerald-900/30 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center md:text-left">
              <span className="text-[10px] uppercase font-mono tracking-widest font-extrabold text-emerald-400 flex items-center justify-center md:justify-start gap-1">
                <BadgePercent className="w-4 h-4" /> ESTIMATED ANNUAL RUNTIME ROI
              </span>
              <p className="text-3xl font-black text-emerald-300 font-sans tracking-tight">
                {netAnnualRevenue > 0 ? `${roiPercentage.toFixed(1)}%` : 'Negative ROI'}
              </p>
              <p className="text-[11px] text-slate-400 leading-tight">
                Net capital payout returns fully back to the Railways treasury system within <strong className="text-slate-200">{paybackMonths.toFixed(1)} months</strong> of active field ops.
              </p>
            </div>

            {/* Payback Visual Meter */}
            <div className="w-32 h-32 relative flex items-center justify-center border-t border-dashed border-slate-800 pt-3 md:pt-0">
              {/* Radial Circle Layout */}
              <svg className="w-24 h-24 transform -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="38"
                  strokeWidth="6"
                  stroke="#1e293b"
                  fill="transparent"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="38"
                  strokeWidth="6"
                  stroke="#10b981"
                  strokeDasharray="238.76"
                  strokeDashoffset={Math.max(0, 238.76 - (Math.min(100, (12 / Math.max(0.1, paybackMonths)) * 100) / 100) * 238.76)}
                  fill="transparent"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[9px] uppercase font-mono text-slate-500">PAYBACK</span>
                <span className="text-lg font-black font-mono text-slate-100">{paybackMonths < 12 ? `${paybackMonths.toFixed(1)}m` : `${(paybackMonths/12).toFixed(1)}y`}</span>
                <span className="text-[8px] text-emerald-500 font-semibold font-mono">TARGET &lt; 5m</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
