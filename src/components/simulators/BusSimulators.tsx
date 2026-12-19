import React, { useState } from 'react';
import { Check, Volume2, ThermometerSnowflake, ThermometerSun, Wind, AlertTriangle, CheckCircle2 } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* 01. Overcrowding & Dwell-Time Boarding Simulator                           */
/* -------------------------------------------------------------------------- */
export function OvercrowdingSimulator() {
  const [allDoor, setAllDoor] = useState(true);
  const [foldingSeats, setFoldingSeats] = useState(false);
  const [curbMarkers, setCurbMarkers] = useState(true);
  const [headwayHold, setHeadwayHold] = useState(false);

  const boardingPax = 32;
  const alightingPax = 18;

  // Base front-only single-door dwell time model (seconds)
  const baseDwell = 38.4;
  let dwell = baseDwell;
  if (allDoor) dwell -= 14.2;
  if (foldingSeats) dwell -= 3.1;
  if (curbMarkers) dwell -= 2.8;
  if (headwayHold) dwell -= 4.4;
  dwell = Math.max(10.5, Number(dwell.toFixed(1)));

  const reductionPct = Math.round(((baseDwell - dwell) / baseDwell) * 100);
  const standingCapacity = 54 + (foldingSeats ? 14 : 0);
  const rearUtilization = 46 + (allDoor ? 22 : 0) + (curbMarkers ? 12 : 0) + (foldingSeats ? 8 : 0);
  const flowRate = Math.round(((boardingPax + alightingPax) / dwell) * 60);

  // Crowd heat opacities (front, mid, rear)
  const frontCrowd = headwayHold ? 0.52 : allDoor ? 0.62 : 0.94;
  const midCrowd = foldingSeats ? 0.42 : allDoor ? 0.58 : 0.72;
  const rearCrowd = rearUtilization > 75 ? 0.48 : 0.25;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-8 bg-[#FAF9F6] border border-[#DCDBD3] rounded-md p-5 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="text-xs font-mono text-[#52575E] tabular-nums">
            12 m Low-Floor Bus Plan · {boardingPax} Boarding / {alightingPax} Alighting
          </div>
          <div className="text-xs font-medium text-[#166534] tabular-nums">
            {dwell <= 18 ? '● Optimal Flow' : dwell <= 26 ? '▲ Moderate Queue' : '▲ Severe Bottleneck'}
          </div>
        </div>

        <svg viewBox="0 0 720 230" className="w-full h-auto" role="img" aria-label="Top-down city bus passenger flow simulation">
          {/* Curb pavement */}
          <rect x="20" y="176" width="680" height="40" fill="#EBEAE4" stroke="#CFCDC3" strokeWidth="1" />
          <text x="36" y="200" fontSize="11" fill="#52575E" fontFamily="IBM Plex Mono, monospace">CURB PLATFORM</text>

          {/* Bus body shell */}
          <rect x="40" y="34" width="640" height="136" rx="18" fill="#FFFFFF" stroke="#2F3E4E" strokeWidth="2.5" />
          {/* Driver cab front */}
          <path d="M40 52 L88 52 L88 152 L40 152" fill="#ECEFF2" stroke="#C4C2B7" strokeWidth="1" />
          <text x="51" y="106" fontSize="10" fill="#52575E" fontFamily="IBM Plex Mono, monospace" transform="rotate(-90 62 106)">CAB</text>

          {/* Density zones */}
          <rect x="92" y="42" width="190" height="120" fill={frontCrowd > 0.78 ? '#9B2226' : '#A85507'} fillOpacity={frontCrowd * 0.24} rx="4" />
          <rect x="286" y="42" width="190" height="120" fill={midCrowd > 0.65 ? '#A85507' : '#1B4D7A'} fillOpacity={midCrowd * 0.22} rx="4" />
          <rect x="480" y="42" width="190" height="120" fill="#14534B" fillOpacity={rearCrowd * 0.26} rx="4" />

          {/* Perimeter seats (top row) */}
          {[108, 146, 184, 222, 310, 348, 386, 424, 500, 538, 576, 614].map((x) => (
            <rect key={`t-${x}`} x={x} y="42" width="28" height="22" rx="3" fill="#DDE2E7" stroke="#8C97A3" strokeWidth="1" />
          ))}

          {/* Bottom seats — middle swaps to folding tip-up benches when enabled */}
          {[108, 146, 500, 538, 576, 614].map((x) => (
            <rect key={`b-${x}`} x={x} y="140" width="28" height="22" rx="3" fill="#DDE2E7" stroke="#8C97A3" strokeWidth="1" />
          ))}
          {foldingSeats ? (
            <rect x="318" y="153" width="110" height="11" rx="2" fill="#E8F2F0" stroke="#14534B" strokeWidth="1.5" strokeDasharray="4 2" />
          ) : (
            [316, 354, 392].map((x) => (
              <rect key={`bm-${x}`} x={x} y="132" width="30" height="30" rx="3" fill="#CFD6DD" stroke="#7A8691" strokeWidth="1" />
            ))
          )}
          <text x="373" y="124" fontSize="9.5" textAnchor="middle" fill={foldingSeats ? '#14534B' : '#52575E'} fontFamily="IBM Plex Mono, monospace">
            {foldingSeats ? 'TIP-UP BENCH (+14 STAND)' : 'FIXED SEATS (NARROW)'}
          </text>

          {/* Doors */}
          {/* Door 1 (Front) */}
          <rect x="192" y="166" width="54" height="9" fill="#1B4D7A" />
          <text x="219" y="191" fontSize="10" textAnchor="middle" fill="#16181A" fontFamily="IBM Plex Mono, monospace" fontWeight="600">D1</text>

          {/* Door 2 (Center) */}
          <rect x="444" y="166" width="54" height="9" fill={allDoor ? '#166534' : '#8C97A3'} />
          <text x="471" y="191" fontSize="10" textAnchor="middle" fill={allDoor ? '#166534' : '#52575E'} fontFamily="IBM Plex Mono, monospace" fontWeight="600">
            {allDoor ? 'D2 (ALL-DOOR)' : 'D2 (EXIT ONLY)'}
          </text>

          {/* Door 3 (Rear) */}
          <rect x="610" y="166" width="44" height="9" fill={allDoor ? '#166534' : '#8C97A3'} />
          <text x="632" y="191" fontSize="10" textAnchor="middle" fill={allDoor ? '#166534' : '#52575E'} fontFamily="IBM Plex Mono, monospace" fontWeight="600">
            {allDoor ? 'D3' : 'D3'}
          </text>

          {/* Curb boarding markers */}
          {curbMarkers && (
            <>
              <rect x="186" y="177" width="66" height="36" fill="none" stroke="#1B4D7A" strokeWidth="1.5" strokeDasharray="4 3" />
              <rect x="438" y="177" width="66" height="36" fill="none" stroke="#166534" strokeWidth="1.5" strokeDasharray="4 3" />
              <rect x="604" y="177" width="56" height="36" fill="none" stroke="#166534" strokeWidth="1.5" strokeDasharray="4 3" />
            </>
          )}

          {/* Flow arrows */}
          <path d="M219 175 L219 102 L160 102" fill="none" stroke="#1B4D7A" strokeWidth="2" markerEnd="url(#arrow-blue)" />
          <path d="M219 112 L345 112" fill="none" stroke="#1B4D7A" strokeWidth="1.6" strokeDasharray="4 3" />
          {allDoor && (
            <>
              <path d="M471 175 L471 92 L548 92" fill="none" stroke="#166534" strokeWidth="2" markerEnd="url(#arrow-green)" />
              <path d="M632 175 L632 110 L580 110" fill="none" stroke="#166534" strokeWidth="2" markerEnd="url(#arrow-green)" />
            </>
          )}

          {/* Zone Load Labels */}
          <text x="186" y="84" fontSize="11" textAnchor="middle" fill="#16181A" fontWeight="600">
            Front Load: {Math.round(frontCrowd * 100)}%
          </text>
          <text x="380" y="84" fontSize="11" textAnchor="middle" fill="#16181A" fontWeight="600">
            Mid Load: {Math.round(midCrowd * 100)}%
          </text>
          <text x="574" y="84" fontSize="11" textAnchor="middle" fill="#16181A" fontWeight="600">
            Rear Use: {rearUtilization}%
          </text>

          <defs>
            <marker id="arrow-blue" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#1B4D7A" />
            </marker>
            <marker id="arrow-green" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#166534" />
            </marker>
          </defs>
        </svg>

        <div className="grid grid-cols-3 gap-4 pt-4 mt-4 border-t border-[#E6E4DC]">
          <div>
            <div className="text-xs text-[#52575E]">Est. Dwell Time</div>
            <div className="text-xl font-mono font-semibold text-[#16181A] tabular-nums">{dwell} s</div>
            <div className="text-[11px] text-[#166534] tabular-nums">−{reductionPct}% vs. baseline</div>
          </div>
          <div>
            <div className="text-xs text-[#52575E]">Throughput Rate</div>
            <div className="text-xl font-mono font-semibold text-[#16181A] tabular-nums">{flowRate} pax/m</div>
            <div className="text-[11px] text-[#52575E]">Combined board/alight</div>
          </div>
          <div>
            <div className="text-xs text-[#52575E]">Standing Spaces</div>
            <div className="text-xl font-mono font-semibold text-[#16181A] tabular-nums">{standingCapacity}</div>
            <div className="text-[11px] text-[#52575E]">4 pax/m² comfort cap</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 bg-white border border-[#DCDBD3] rounded-md p-5 flex flex-col justify-between">
        <div>
          <h4 className="text-sm font-semibold text-[#16181A] mb-1">Active Interventions</h4>
          <p className="text-xs text-[#52575E] mb-4">Toggle low-cost measures to model dwell reduction.</p>
          <div className="space-y-2.5">
            {[
              { label: 'All-door proof-of-payment', desc: '−14.2 s stop friction', active: allDoor, toggle: () => setAllDoor(!allDoor) },
              { label: 'Center tip-up folding benches', desc: '+14 peak standing spaces', active: foldingSeats, toggle: () => setFoldingSeats(!foldingSeats) },
              { label: 'Sidewalk door-zone markings', desc: 'Separates queue streams', active: curbMarkers, toggle: () => setCurbMarkers(!curbMarkers) },
              { label: 'Headway-based dispatch hold', desc: 'Prevents bunching waves', active: headwayHold, toggle: () => setHeadwayHold(!headwayHold) },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.toggle}
                className={`w-full text-left px-3.5 py-2.5 rounded-md border transition-colors flex items-start justify-between gap-3 ${
                  item.active
                    ? 'bg-[#EBF2F8] border-[#1B4D7A] text-[#16181A]'
                    : 'bg-[#FAF9F6] border-[#DCDBD3] text-[#52575E] hover:border-[#A8A69B]'
                }`}
              >
                <div>
                  <div className="text-xs font-semibold leading-tight">{item.label}</div>
                  <div className="text-[11px] mt-0.5 text-[#52575E]">{item.desc}</div>
                </div>
                <div
                  className={`w-4 h-4 rounded-sm shrink-0 mt-0.5 flex items-center justify-center border ${
                    item.active ? 'bg-[#1B4D7A] border-[#1B4D7A] text-white' : 'bg-white border-[#B4B1A5]'
                  }`}
                >
                  {item.active && <Check className="w-3 h-3" strokeWidth={2.5} />}
                </div>
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setAllDoor(false);
            setFoldingSeats(false);
            setCurbMarkers(false);
            setHeadwayHold(false);
          }}
          className="mt-4 w-full py-2 px-3 text-xs font-medium text-[#52575E] border border-[#DCDBD3] rounded-md hover:bg-[#F6F6F3] transition-colors"
        >
          Reset to Legacy Baseline
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 02. HVAC & Air Curtain Cross-Section Simulator                             */
/* -------------------------------------------------------------------------- */
export function HvacSimulator() {
  const [weather, setWeather] = useState<'winter' | 'summer'>('winter');
  const [doorOpen, setDoorOpen] = useState(true);
  const [airCurtain, setAirCurtain] = useState(true);
  const [co2Dcv, setCo2Dcv] = useState(true);

  const exteriorTemp = weather === 'winter' ? -12 : 38;
  const targetTemp = weather === 'winter' ? 21 : 23;

  let frontDrift = 0;
  if (doorOpen) {
    frontDrift = airCurtain ? (weather === 'winter' ? -2.4 : 2.6) : weather === 'winter' ? -7.2 : 6.9;
  }
  const frontTemp = Number((targetTemp + frontDrift).toFixed(1));
  const midTemp = Number((targetTemp + frontDrift * 0.35).toFixed(1));
  const rearTemp = Number((targetTemp + (airCurtain ? 0.2 : -0.9)).toFixed(1));

  const co2Ppm = co2Dcv ? 840 : doorOpen ? 1480 : 2190;
  const energySavings = (airCurtain ? 19 : 0) + (co2Dcv ? 14 : 0);

  const isOptimal = Math.abs(frontTemp - targetTemp) <= 3 && co2Ppm <= 1000;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-8 bg-[#FAF9F6] border border-[#DCDBD3] rounded-md p-5 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="text-xs font-mono text-[#52575E] tabular-nums">
            Exterior: {exteriorTemp > 0 ? `+${exteriorTemp}` : exteriorTemp}°C · Door: {doorOpen ? 'OPEN (18 s cycle)' : 'CLOSED'}
          </div>
          <div className={`text-xs font-medium ${isOptimal ? 'text-[#166534]' : 'text-[#A85507]'}`}>
            {isOptimal ? '● Uniform & Healthy' : '▲ Thermal Drift / CO₂ Rise'}
          </div>
        </div>

        <svg viewBox="0 0 720 230" className="w-full h-auto" role="img" aria-label="Side cross section of bus HVAC and doorway air curtain airflow">
          {/* Rooftop HVAC unit */}
          <rect x="275" y="18" width="180" height="22" rx="4" fill="#2F3E4E" />
          <text x="365" y="33" fontSize="10" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace">
            {co2Dcv ? '3-ZONE HVAC + CO₂ DCV' : 'SINGLE-ZONE FIXED RECIRC'}
          </text>

          {/* Bus profile */}
          <rect x="44" y="40" width="632" height="145" rx="14" fill="#FFFFFF" stroke="#2F3E4E" strokeWidth="2.5" />

          {/* Gradient heat wash inside cabin */}
          <defs>
            <linearGradient id="tempGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={doorOpen && !airCurtain ? (weather === 'winter' ? '#3B82F6' : '#DC2626') : '#14534B'} stopOpacity={doorOpen ? (airCurtain ? 0.14 : 0.34) : 0.08} />
              <stop offset="50%" stopColor="#1B4D7A" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#14534B" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <rect x="47" y="43" width="626" height="139" rx="12" fill="url(#tempGrad)" />

          {/* Overhead Supply Ducts */}
          <line x1="120" y1="54" x2="620" y2="54" stroke="#1B4D7A" strokeWidth="4" strokeDasharray="10 4" />
          {/* Door Aperture */}
          <rect x="115" y="68" width="70" height="115" fill={doorOpen ? '#E2E8F0' : '#F4F3EE'} stroke={doorOpen ? '#1B4D7A' : '#8C97A3'} strokeWidth="1.5" strokeDasharray={doorOpen ? '4 2' : '0'} />
          <text x="150" y="198" fontSize="10" textAnchor="middle" fill="#16181A" fontFamily="IBM Plex Mono, monospace">
            {doorOpen ? 'DOOR OPEN' : 'DOOR SEALED'}
          </text>

          {/* Air curtain vertical sheet */}
          {doorOpen && airCurtain && (
            <g>
              <rect x="117" y="60" width="66" height="8" rx="2" fill="#1B4D7A" />
              {[126, 138, 150, 162, 174].map((x) => (
                <line key={x} x1={x} y1="68" x2={x - 10} y2="178" stroke="#1B4D7A" strokeWidth="2" strokeDasharray="5 3" />
              ))}
              <text x="150" y="213" fontSize="9.5" textAnchor="middle" fill="#1B4D7A" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
                AIR CURTAIN 7.5 m/s
              </text>
            </g>
          )}

          {/* Uncontained convective draft arrows when door open without air curtain */}
          {doorOpen && !airCurtain && (
            <g>
              <path d="M55 155 Q135 155 245 145" fill="none" stroke={weather === 'winter' ? '#1D4ED8' : '#9B2226'} strokeWidth="2.8" />
              <path d="M225 85 Q130 82 55 78" fill="none" stroke={weather === 'winter' ? '#9B2226' : '#1D4ED8'} strokeWidth="2.2" strokeDasharray="5 3" />
              <text x="150" y="213" fontSize="9.5" textAnchor="middle" fill="#9B2226" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
                CONVECTIVE LOSS ≈ 40%
              </text>
            </g>
          )}

          {/* Temperature Nodes */}
          <g>
            <circle cx="245" cy="116" r="24" fill="#FFFFFF" stroke="#2F3E4E" strokeWidth="1.5" />
            <text x="245" y="114" fontSize="11" fontWeight="600" textAnchor="middle" fill="#16181A" fontFamily="IBM Plex Mono, monospace">{frontTemp}°</text>
            <text x="245" y="126" fontSize="8.5" textAnchor="middle" fill="#52575E">Front</text>

            <circle cx="400" cy="116" r="24" fill="#FFFFFF" stroke="#2F3E4E" strokeWidth="1.5" />
            <text x="400" y="114" fontSize="11" fontWeight="600" textAnchor="middle" fill="#16181A" fontFamily="IBM Plex Mono, monospace">{midTemp}°</text>
            <text x="400" y="126" fontSize="8.5" textAnchor="middle" fill="#52575E">Mid</text>

            <circle cx="565" cy="116" r="24" fill="#FFFFFF" stroke="#2F3E4E" strokeWidth="1.5" />
            <text x="565" y="114" fontSize="11" fontWeight="600" textAnchor="middle" fill="#16181A" fontFamily="IBM Plex Mono, monospace">{rearTemp}°</text>
            <text x="565" y="126" fontSize="8.5" textAnchor="middle" fill="#52575E">Rear</text>
          </g>
        </svg>

        <div className="grid grid-cols-3 gap-4 pt-4 mt-4 border-t border-[#E6E4DC]">
          <div>
            <div className="text-xs text-[#52575E]">Front–Rear Delta</div>
            <div className="text-xl font-mono font-semibold text-[#16181A] tabular-nums">
              {Math.abs(frontTemp - rearTemp).toFixed(1)} °C
            </div>
            <div className="text-[11px] text-[#52575E]">Target ≤ 2.0 °C</div>
          </div>
          <div>
            <div className="text-xs text-[#52575E]">Cabin CO₂ Level</div>
            <div className={`text-xl font-mono font-semibold tabular-nums ${co2Ppm > 1000 ? 'text-[#A85507]' : 'text-[#166534]'}`}>
              {co2Ppm} ppm
            </div>
            <div className="text-[11px] text-[#52575E]">ASHRAE cap 1,000</div>
          </div>
          <div>
            <div className="text-xs text-[#52575E]">HVAC Power Saved</div>
            <div className="text-xl font-mono font-semibold text-[#1B4D7A] tabular-nums">
              {energySavings}%
            </div>
            <div className="text-[11px] text-[#52575E]">vs. fixed recirc</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 bg-white border border-[#DCDBD3] rounded-md p-5 flex flex-col gap-4">
        <div>
          <div className="text-xs font-semibold text-[#16181A] mb-2">Exterior Weather Extreme</div>
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F2F1EC] rounded-md">
            <button
              type="button"
              onClick={() => setWeather('winter')}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 text-xs font-medium rounded transition-colors ${
                weather === 'winter' ? 'bg-white text-[#16181A] shadow-sm' : 'text-[#52575E]'
              }`}
            >
              <ThermometerSnowflake className="w-3.5 h-3.5" /> −12°C Winter
            </button>
            <button
              type="button"
              onClick={() => setWeather('summer')}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 text-xs font-medium rounded transition-colors ${
                weather === 'summer' ? 'bg-white text-[#16181A] shadow-sm' : 'text-[#52575E]'
              }`}
            >
              <ThermometerSun className="w-3.5 h-3.5" /> +38°C Heat
            </button>
          </div>
        </div>

        <div>
          <div className="text-xs font-semibold text-[#16181A] mb-2">Door State</div>
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F2F1EC] rounded-md">
            <button
              type="button"
              onClick={() => setDoorOpen(true)}
              className={`py-2 px-2 text-xs font-medium rounded transition-colors ${doorOpen ? 'bg-white text-[#16181A] shadow-sm' : 'text-[#52575E]'}`}
            >
              Open Cycle
            </button>
            <button
              type="button"
              onClick={() => setDoorOpen(false)}
              className={`py-2 px-2 text-xs font-medium rounded transition-colors ${!doorOpen ? 'bg-white text-[#16181A] shadow-sm' : 'text-[#52575E]'}`}
            >
              Closed Cruise
            </button>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-[#ECEAE3]">
          <button
            type="button"
            onClick={() => setAirCurtain(!airCurtain)}
            className={`w-full text-left px-3.5 py-2.5 rounded-md border flex items-center justify-between text-xs font-medium transition-colors ${
              airCurtain ? 'bg-[#EBF2F8] border-[#1B4D7A] text-[#16181A]' : 'bg-[#FAF9F6] border-[#DCDBD3] text-[#52575E]'
            }`}
          >
            <span className="flex items-center gap-2"><Wind className="w-3.5 h-3.5" /> Door Air Curtain (7.5 m/s)</span>
            <span className="font-mono">{airCurtain ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            onClick={() => setCo2Dcv(!co2Dcv)}
            className={`w-full text-left px-3.5 py-2.5 rounded-md border flex items-center justify-between text-xs font-medium transition-colors ${
              co2Dcv ? 'bg-[#E8F2F0] border-[#14534B] text-[#16181A]' : 'bg-[#FAF9F6] border-[#DCDBD3] text-[#52575E]'
            }`}
          >
            <span>CO₂ Demand Ventilation</span>
            <span className="font-mono">{co2Dcv ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        <p className="text-[11px] leading-relaxed text-[#52575E] mt-auto">
          Door-interlocked curtains only spin while leaves open, isolating interior conditioned air while preserving electric-bus range.
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 03. Accessibility Step-by-Step Low-Floor Layout Planner                    */
/* -------------------------------------------------------------------------- */
const ACCESS_STEPS = [
  {
    step: 0,
    label: 'Legacy Baseline',
    throat: 780,
    turn: 1220,
    secureSec: 85,
    note: 'Narrow pedestal farebox traps powerchairs; single shared bay forces wheelchairs and double strollers to compete.',
  },
  {
    step: 1,
    label: 'Step 1: Entry Throat',
    throat: 940,
    turn: 1260,
    secureSec: 70,
    note: 'Cantilevered validator flush on bulkhead opens ≥ 900 mm continuous clearance with 1:12 electric fold-out ramp.',
  },
  {
    step: 2,
    label: 'Step 2: Wheelchair Bay',
    throat: 940,
    turn: 1500,
    secureSec: 15,
    note: 'Rear-facing padded bulkhead + one-hand containment bar enables fast autonomous securement with 1,500 mm turning circle.',
  },
  {
    step: 3,
    label: 'Step 3: Stroller Bay',
    throat: 940,
    turn: 1500,
    secureSec: 15,
    note: 'Independent 1,450 × 650 mm stroller zone added opposite Door 2 with tip-up benches and dual wheel-chock guides.',
  },
  {
    step: 4,
    label: 'Step 4: Universal Finish',
    throat: 940,
    turn: 1500,
    secureSec: 12,
    note: '950 mm reach tactile buttons, blue wheelchair signage, and high-contrast LRV ≥ 30% yellow step nosings complete compliance.',
  },
];

export function AccessibilitySimulator() {
  const [stage, setStage] = useState(4);
  const current = ACCESS_STEPS[stage];

  return (
    <div className="bg-[#FAF9F6] border border-[#DCDBD3] rounded-md p-5">
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EEEEE9] rounded-md mb-5">
        {ACCESS_STEPS.map((s) => (
          <button
            key={s.step}
            type="button"
            onClick={() => setStage(s.step)}
            className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap transition-colors ${
              stage === s.step ? 'bg-white text-[#16181A] shadow-sm' : 'text-[#52575E] hover:text-[#16181A]'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8">
          <svg viewBox="0 0 700 220" className="w-full h-auto" role="img" aria-label="Step-by-step accessible city bus interior layout plan">
            <rect x="20" y="20" width="660" height="175" rx="18" fill="#FFFFFF" stroke="#2F3E4E" strokeWidth="2.5" />

            {/* Front door & ramp */}
            <rect x="92" y="189" width="66" height="8" fill="#1B4D7A" />
            {stage >= 1 && (
              <rect x="92" y="197" width="66" height="18" fill="#EBF2F8" stroke="#1B4D7A" strokeWidth="1.2" />
            )}
            <text x="125" y="210" fontSize="9" textAnchor="middle" fill="#1B4D7A" fontFamily="IBM Plex Mono, monospace">
              {stage >= 1 ? '1:12 RAMP' : 'ENTRY'}
            </text>

            {/* Farebox throat */}
            <rect x="115" y={stage >= 1 ? 82 : 108} width={stage >= 1 ? 16 : 36} height={stage >= 1 ? 26 : 38} fill={stage >= 1 ? '#166534' : '#9B2226'} rx="3" />
            <text x="145" y="150" fontSize="9.5" fill={stage >= 1 ? '#166534' : '#9B2226'} fontFamily="IBM Plex Mono, monospace" fontWeight="600">
              {current.throat} mm
            </text>

            {/* Center Turning Circle */}
            <circle
              cx="340"
              cy="112"
              r={stage >= 2 ? 52 : 34}
              fill={stage >= 2 ? '#EBF2F8' : '#FCF4E8'}
              stroke={stage >= 2 ? '#1B4D7A' : '#A85507'}
              strokeWidth="1.5"
              strokeDasharray="5 3"
            />
            <text x="340" y="110" fontSize="10" fontWeight="600" textAnchor="middle" fill="#16181A" fontFamily="IBM Plex Mono, monospace">
              Ø {current.turn}
            </text>
            <text x="340" y="123" fontSize="8.5" textAnchor="middle" fill="#52575E">Turning Zone</text>

            {/* Rear-Facing Wheelchair Bay */}
            <rect
              x="210"
              y="32"
              width="108"
              height="56"
              rx="4"
              fill={stage >= 2 ? '#EBF2F8' : '#F2F1EC'}
              stroke={stage >= 2 ? '#1B4D7A' : '#8C97A3'}
              strokeWidth="2"
            />
            {stage >= 2 && <rect x="210" y="34" width="10" height="52" fill="#1B4D7A" rx="2" />}
            <text x="268" y="57" fontSize="9.5" textAnchor="middle" fontWeight="600" fill={stage >= 2 ? '#1B4D7A' : '#52575E'}>
              {stage >= 2 ? 'Wheelchair Bay' : 'Shared Contested'}
            </text>
            <text x="268" y="70" fontSize="8.5" textAnchor="middle" fill="#52575E" fontFamily="IBM Plex Mono, monospace">
              1,300×750 mm
            </text>

            {/* Dedicated Stroller Bay */}
            {stage >= 3 ? (
              <g>
                <rect x="405" y="126" width="120" height="56" rx="4" fill="#E8F2F0" stroke="#14534B" strokeWidth="2" />
                <text x="465" y="151" fontSize="9.5" textAnchor="middle" fontWeight="600" fill="#14534B">Stroller / Pram Bay</text>
                <text x="465" y="164" fontSize="8.5" textAnchor="middle" fill="#52575E" fontFamily="IBM Plex Mono, monospace">1,450×650 mm</text>
              </g>
            ) : (
              <g>
                {[410, 446, 482].map((x) => (
                  <rect key={x} x={x} y="142" width="30" height="36" rx="3" fill="#DDE2E7" stroke="#8C97A3" strokeWidth="1" />
                ))}
                <text x="461" y="135" fontSize="8.5" textAnchor="middle" fill="#52575E">Fixed Seats</text>
              </g>
            )}

            {/* High-Contrast Nosings & Low Buttons in Stage 4 */}
            {stage >= 4 && (
              <g>
                <rect x="545" y="28" width="6" height="158" fill="#EAB308" />
                <circle cx="226" cy="88" r="7" fill="#1B4D7A" />
                <text x="226" y="91" fontSize="8" textAnchor="middle" fill="#FFFFFF" fontWeight="700">B</text>
                <circle cx="420" cy="126" r="7" fill="#14534B" />
                <text x="420" y="129" fontSize="8" textAnchor="middle" fill="#FFFFFF" fontWeight="700">B</text>
                <text x="580" y="110" fontSize="9" fill="#854D0E" fontFamily="IBM Plex Mono, monospace" fontWeight="600">LRV ≥ 30%</text>
                <text x="580" y="122" fontSize="8.5" fill="#52575E">Step Nosing</text>
              </g>
            )}

            {/* Door 2 */}
            <rect x="500" y="189" width="62" height="8" fill="#14534B" />
          </svg>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white border border-[#DCDBD3] rounded-md p-4">
            <div className="text-xs font-mono text-[#52575E] mb-1">Active Phase</div>
            <div className="text-base font-serif font-semibold text-[#16181A] mb-2">{current.label}</div>
            <p className="text-xs leading-relaxed text-[#52575E]">{current.note}</p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center bg-white border border-[#DCDBD3] rounded-md p-3">
            <div>
              <div className="text-[10px] text-[#52575E]">Entry</div>
              <div className={`text-sm font-mono font-semibold tabular-nums ${current.throat >= 900 ? 'text-[#166534]' : 'text-[#9B2226]'}`}>
                {current.throat}mm
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#52575E]">Turn Ø</div>
              <div className={`text-sm font-mono font-semibold tabular-nums ${current.turn >= 1500 ? 'text-[#166534]' : 'text-[#A85507]'}`}>
                {current.turn}mm
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#52575E]">Secure</div>
              <div className={`text-sm font-mono font-semibold tabular-nums ${current.secureSec <= 20 ? 'text-[#166534]' : 'text-[#9B2226]'}`}>
                {current.secureSec}s
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 04. Acoustic Octave-Band Spectrum Simulator (Diesel vs Electric)           */
/* -------------------------------------------------------------------------- */
const BANDS = ['63 Hz', '125 Hz', '250 Hz', '500 Hz', '1 kHz', '2 kHz', '4 kHz', '8 kHz'];
const DIESEL_BASE = [79, 77, 74, 71, 68, 65, 59, 53];
const EV_BASE = [62, 60, 58, 61, 63, 66, 68, 56];

export function AcousticSimulator() {
  const [powertrain, setPowertrain] = useState<'diesel' | 'electric'>('diesel');
  const [mounts, setMounts] = useState(true);
  const [cldMats, setCldMats] = useState(false);
  const [doorSeals, setDoorSeals] = useState(true);
  const [pwmTune, setPwmTune] = useState(false);

  const base = powertrain === 'diesel' ? DIESEL_BASE : EV_BASE;
  const values = base.map((val, idx) => {
    let v = val;
    if (mounts && idx <= 2) v -= powertrain === 'diesel' ? 6 : 3;
    if (cldMats && idx >= 1 && idx <= 4) v -= 4;
    if (doorSeals && idx >= 3 && idx <= 6) v -= 4.5;
    if (pwmTune && powertrain === 'electric' && idx >= 5 && idx <= 7) v -= 8;
    return Math.max(40, Number(v.toFixed(1)));
  });

  const avgDb = (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1);
  const sti = Math.min(0.86, Number((0.46 + (powertrain === 'electric' ? 0.14 : 0) + (mounts ? 0.06 : 0) + (cldMats ? 0.05 : 0) + (doorSeals ? 0.08 : 0) + (pwmTune && powertrain === 'electric' ? 0.07 : 0)).toFixed(2)));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-8 bg-[#FAF9F6] border border-[#DCDBD3] rounded-md p-5 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="text-xs font-mono text-[#52575E]">
            Cabin Octave-Band Sound Pressure Level (dBA) · {powertrain === 'diesel' ? 'Diesel Euro VI' : 'Battery Electric'}
          </div>
          <div className="text-xs font-medium text-[#1B4D7A] tabular-nums">
            Mean {avgDb} dBA · STI {sti}
          </div>
        </div>

        <svg viewBox="0 0 680 220" className="w-full h-auto" role="img" aria-label="Octave band acoustic noise chart comparing baseline and treated bus cabins">
          {/* Y-axis gridlines */}
          {[40, 50, 60, 70, 80].map((db) => {
            const y = 185 - (db - 35) * 3.1;
            return (
              <g key={db}>
                <line x1="48" y1={y} x2="660" y2={y} stroke="#E4E2DA" strokeWidth="1" />
                <text x="38" y={y + 4} fontSize="10" textAnchor="end" fill="#6E737A" fontFamily="IBM Plex Mono, monospace">{db}</text>
              </g>
            );
          })}

          {/* Bars */}
          {BANDS.map((band, i) => {
            const x = 68 + i * 74;
            const baseH = (base[i] - 35) * 3.1;
            const curH = (values[i] - 35) * 3.1;
            return (
              <g key={band}>
                {/* Baseline ghost bar */}
                <rect x={x} y={185 - baseH} width="22" height={baseH} fill="#D8D6CE" rx="2" />
                {/* Treated bar */}
                <rect x={x + 25} y={185 - curH} width="22" height={curH} fill={powertrain === 'diesel' ? '#2F3E4E' : '#1B4D7A'} rx="2" />
                <text x={x + 36} y={185 - curH - 5} fontSize="9" textAnchor="middle" fill="#16181A" fontFamily="IBM Plex Mono, monospace">{values[i]}</text>
                <text x={x + 24} y="206" fontSize="10" textAnchor="middle" fill="#52575E" fontFamily="IBM Plex Mono, monospace">{band}</text>
              </g>
            );
          })}
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#52575E] pt-3 mt-2 border-t border-[#E6E4DC]">
          <span>Gray bar = Untreated baseline · Solid bar = With active mitigation</span>
          <span className="font-mono">{sti >= 0.65 ? '● Clear PA Intelligibility' : '▲ Moderate Masking'}</span>
        </div>
      </div>

      <div className="lg:col-span-4 bg-white border border-[#DCDBD3] rounded-md p-5 flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-1 p-1 bg-[#F2F1EC] rounded-md mb-1">
          <button
            type="button"
            onClick={() => setPowertrain('diesel')}
            className={`py-2 text-xs font-medium rounded transition-colors ${powertrain === 'diesel' ? 'bg-white text-[#16181A] shadow-sm' : 'text-[#52575E]'}`}
          >
            Diesel Bus
          </button>
          <button
            type="button"
            onClick={() => setPowertrain('electric')}
            className={`py-2 text-xs font-medium rounded transition-colors ${powertrain === 'electric' ? 'bg-white text-[#16181A] shadow-sm' : 'text-[#52575E]'}`}
          >
            Electric Bus
          </button>
        </div>

        {[
          { label: 'Elastomeric Mount Swap', sub: 'Low-freq boom (63–250 Hz)', val: mounts, set: () => setMounts(!mounts) },
          { label: 'Wheel-Arch Butyl CLD Mats', sub: 'Road drum & cavity damping', val: cldMats, set: () => setCldMats(!cldMats) },
          { label: 'Dual-Lip Door EPDM Seals', sub: 'Blocks wind & street noise', val: doorSeals, set: () => setDoorSeals(!doorSeals) },
          { label: 'EV Inverter PWM Tuning', sub: 'Softens 2–8 kHz whine', val: pwmTune, set: () => setPwmTune(!pwmTune), evOnly: true },
        ].map((opt) => (
          <button
            key={opt.label}
            type="button"
            onClick={opt.set}
            disabled={opt.evOnly && powertrain === 'diesel'}
            className={`w-full text-left px-3.5 py-2.5 rounded-md border transition-colors flex items-center justify-between gap-2 ${
              opt.evOnly && powertrain === 'diesel'
                ? 'opacity-45 cursor-not-allowed bg-[#FAF9F6] border-[#E2E0D8]'
                : opt.val
                ? 'bg-[#EBF2F8] border-[#1B4D7A] text-[#16181A]'
                : 'bg-[#FAF9F6] border-[#DCDBD3] text-[#52575E]'
            }`}
          >
            <div>
              <div className="text-xs font-semibold">{opt.label}</div>
              <div className="text-[11px] text-[#52575E]">{opt.sub}</div>
            </div>
            <span className="text-[11px] font-mono font-medium">{opt.val && !(opt.evOnly && powertrain === 'diesel') ? 'ON' : 'OFF'}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 05. Quiet Cabin Behavioral Cue & Copywriting Comparator                    */
/* -------------------------------------------------------------------------- */
const NUDGE_ITEMS = [
  {
    id: 'window',
    tab: 'Window Decal',
    badHeading: 'NO LOUD MUSIC / NO PHONE CALLS',
    badSub: 'VIOLATORS SUBJECT TO $50 FINE',
    badEffect: 'Triggers psychological reactance; invites rider glaring and verbal disputes.',
    goodHeading: 'Headphones keep this ride peaceful.',
    goodSub: 'Thank you for sharing the quiet.',
    goodEffect: 'Uses descriptive social norming & autonomy-preserving warmth (+34% compliance).',
  },
  {
    id: 'seatback',
    tab: 'Seat-Back Card',
    badHeading: 'SILENCE REQUIRED IN THIS AREA',
    badSub: 'REPORT NOISY PASSENGERS TO DRIVER',
    badEffect: 'Deputizes bystanders, placing unnecessary conflict risk onto operators.',
    goodHeading: 'Short, soft calls appreciated.',
    goodSub: 'Lowered voices help everyone unwind on the way home.',
    goodEffect: 'Frames considerate behavior as mutual care during shared commuting hours.',
  },
  {
    id: 'audio',
    tab: 'Audio Prompt',
    badHeading: '[Piercing Horn] "Attention: Turn off speakerphones immediately."',
    badSub: 'Fixed 78 dB playback regardless of cabin quietness',
    badEffect: 'Spikes baseline cabin arousal; causes riders to speak even louder afterward.',
    goodHeading: '[Soft 2-tone marimba chime] "Welcome aboard. Please use headphones for audio."',
    goodSub: 'Auto-gain adjusts gently to ambient cabin floor (60–64 dB)',
    goodEffect: 'Ambient volume mirroring calms speech volume unconsciously.',
  },
];

export function QuietCabinSimulator() {
  const [touchpoint, setTouchpoint] = useState(0);
  const [mode, setMode] = useState<'nudge' | 'harsh'>('nudge');
  const item = NUDGE_ITEMS[touchpoint];

  return (
    <div className="bg-[#FAF9F6] border border-[#DCDBD3] rounded-md p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-1 p-1 bg-[#EEEEE9] rounded-md">
          {NUDGE_ITEMS.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTouchpoint(idx)}
              className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap transition-colors ${
                touchpoint === idx ? 'bg-white text-[#16181A] shadow-sm' : 'text-[#52575E]'
              }`}
            >
              {t.tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#EEEEE9] rounded-md">
          <button
            type="button"
            onClick={() => setMode('harsh')}
            className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap transition-colors ${
              mode === 'harsh' ? 'bg-white text-[#9B2226] shadow-sm' : 'text-[#52575E]'
            }`}
          >
            Avoid (Harsh)
          </button>
          <button
            type="button"
            onClick={() => setMode('nudge')}
            className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap transition-colors ${
              mode === 'nudge' ? 'bg-white text-[#14534B] shadow-sm' : 'text-[#52575E]'
            }`}
          >
            Recommended Nudge
          </button>
        </div>
      </div>

      {/* Physical Mockup Preview */}
      <div
        className={`rounded-md border p-8 md:p-10 transition-colors flex flex-col items-center text-center ${
          mode === 'harsh'
            ? 'bg-[#FBEFEF] border-[#DC9B9D]'
            : 'bg-[#FFFFFF] border-[#C9D8D5]'
        }`}
      >
        <div className="text-[11px] font-mono text-[#52575E] mb-4 flex items-center gap-1.5">
          {mode === 'harsh' ? (
            <><AlertTriangle className="w-3.5 h-3.5 text-[#9B2226]" /> Legacy Prohibitive Signage · 1,550 mm Eye Level</>
          ) : (
            <><CheckCircle2 className="w-3.5 h-3.5 text-[#14534B]" /> Frosted Matte Cue · 1,550 mm Eye Level</>
          )}
        </div>

        {touchpoint === 2 && (
          <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-4 ${mode === 'harsh' ? 'bg-[#9B2226] text-white' : 'bg-[#E8F2F0] text-[#14534B]'}`}>
            <Volume2 className="w-5 h-5" />
          </div>
        )}

        <div
          className={`max-w-xl ${
            mode === 'harsh'
              ? 'font-sans font-bold text-xl md:text-2xl tracking-tight text-[#9B2226]'
              : 'font-serif font-medium text-2xl md:text-3xl text-[#16181A]'
          }`}
        >
          {mode === 'harsh' ? item.badHeading : item.goodHeading}
        </div>
        <div className={`mt-2.5 text-sm ${mode === 'harsh' ? 'font-mono text-[#7F1D1D]' : 'text-[#52575E]'}`}>
          {mode === 'harsh' ? item.badSub : item.goodSub}
        </div>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#52575E]">
        <span>
          <strong className="text-[#16181A]">Behavioral Effect:</strong> {mode === 'harsh' ? item.badEffect : item.goodEffect}
        </span>
      </div>
    </div>
  );
}
