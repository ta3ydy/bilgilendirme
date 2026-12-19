import React, { useState } from 'react';
import { ShieldCheck, Eye, PhoneCall, SunMedium } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* 11. Bus & Rail Emergency Evacuation Bottleneck Visualizer                  */
/* -------------------------------------------------------------------------- */
export function EvacuationSimulator() {
  const [vehicle, setVehicle] = useState<'bus' | 'rail'>('bus');
  const [guidance, setGuidance] = useState(true);
  const [clearVestibule, setClearVestibule] = useState(true);

  const baseSec = vehicle === 'bus' ? 128 : 142;
  let egressSec = baseSec;
  if (guidance) egressSec -= vehicle === 'bus' ? 34 : 38;
  if (clearVestibule) egressSec -= 18;

  const frontShare = guidance ? 46 : 72;
  const rearShare = 100 - frontShare;
  const safe = egressSec <= 90;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-8 bg-[#FAF9F6] border border-[#DCDBD3] rounded-md p-5 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="text-xs font-mono text-[#52575E]">
            {vehicle === 'bus' ? 'Articulated Urban Bus · 3 Doors' : 'Intercity Rail Car · End Vestibules'}
          </div>
          <div className={`text-xs font-medium tabular-nums ${safe ? 'text-[#166534]' : 'text-[#9B2226]'}`}>
            {safe ? '● Meets ≤ 90 s Target' : '▲ Above Safe Threshold'}
          </div>
        </div>

        <svg viewBox="0 0 700 190" className="w-full h-auto" role="img" aria-label="Emergency evacuation flow and photoluminescent floor guidance diagram">
          <rect x="24" y="28" width="652" height="122" rx="16" fill={guidance ? '#13201E' : '#1E242B'} stroke="#2F3E4E" strokeWidth="2.5" />

          {/* Smoke haze simulation */}
          <rect x="28" y="32" width="644" height="36" fill="#64748B" fillOpacity="0.35" rx="12" />
          <text x="350" y="54" fontSize="9.5" textAnchor="middle" fill="#E2E8F0" fontFamily="IBM Plex Mono, monospace">
            RISING SMOKE OBSCURES OVERHEAD SIGNS
          </text>

          {/* Exits */}
          <rect x="115" y="144" width="62" height="10" fill={guidance ? '#4ADE80' : '#94A3B8'} />
          <rect x="330" y="144" width="62" height="10" fill={guidance ? '#4ADE80' : '#94A3B8'} />
          <rect x="550" y="144" width="62" height="10" fill={guidance ? '#4ADE80' : '#94A3B8'} />

          {/* Luggage blockage hazard if not clear */}
          {!clearVestibule && (
            <g>
              <rect x="335" y="114" width="52" height="24" rx="3" fill="#B45309" stroke="#FDE68A" strokeWidth="1.5" />
              <text x="361" y="130" fontSize="8.5" textAnchor="middle" fill="#FFFFFF" fontWeight="600">LUGGAGE</text>
            </g>
          )}

          {/* Low-level photoluminescent strip */}
          {guidance && (
            <g>
              <line x1="56" y1="138" x2="646" y2="138" stroke="#4ADE80" strokeWidth="4" strokeDasharray="12 6" />
              <text x="350" y="176" fontSize="9.5" textAnchor="middle" fill="#14534B" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
                ISO 16069 LOW-LEVEL PHOTOLUMINESCENT CHEVRONS (150 mm OFF FLOOR)
              </text>
            </g>
          )}

          {/* Directional flow shares */}
          <text x="146" y="102" fontSize="11" fontWeight="600" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace">
            {frontShare}%
          </text>
          <text x="146" y="115" fontSize="8.5" textAnchor="middle" fill="#CBD5E1">Front Exit</text>

          <text x="580" y="102" fontSize="11" fontWeight="600" textAnchor="middle" fill={guidance ? '#86EFAC' : '#FCA5A5'} fontFamily="IBM Plex Mono, monospace">
            {rearShare}%
          </text>
          <text x="580" y="115" fontSize="8.5" textAnchor="middle" fill="#CBD5E1">Mid / Rear Exits</text>
        </svg>

        <div className="grid grid-cols-3 gap-4 pt-4 mt-2 border-t border-[#E6E4DC]">
          <div>
            <div className="text-xs text-[#52575E]">90% Egress Time</div>
            <div className={`text-xl font-mono font-semibold tabular-nums ${safe ? 'text-[#166534]' : 'text-[#9B2226]'}`}>
              {egressSec} s
            </div>
          </div>
          <div>
            <div className="text-xs text-[#52575E]">Entry-Door Bias</div>
            <div className="text-xl font-mono font-semibold tabular-nums text-[#16181A]">
              {frontShare}%
            </div>
          </div>
          <div>
            <div className="text-xs text-[#52575E]">Glow Duration</div>
            <div className="text-xl font-mono font-semibold tabular-nums text-[#14534B]">
              {guidance ? '60+ min' : '0 min'}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 bg-white border border-[#DCDBD3] rounded-md p-5 flex flex-col gap-3.5">
        <div className="grid grid-cols-2 gap-1 p-1 bg-[#F2F1EC] rounded-md">
          <button
            type="button"
            onClick={() => setVehicle('bus')}
            className={`py-2 text-xs font-medium rounded transition-colors ${vehicle === 'bus' ? 'bg-white text-[#16181A] shadow-sm' : 'text-[#52575E]'}`}
          >
            City Bus
          </button>
          <button
            type="button"
            onClick={() => setVehicle('rail')}
            className={`py-2 text-xs font-medium rounded transition-colors ${vehicle === 'rail' ? 'bg-white text-[#16181A] shadow-sm' : 'text-[#52575E]'}`}
          >
            Rail Coach
          </button>
        </div>

        <button
          type="button"
          onClick={() => setGuidance(!guidance)}
          className={`w-full text-left px-3.5 py-2.5 rounded-md border text-xs font-medium flex items-center justify-between transition-colors ${
            guidance ? 'bg-[#E8F2F0] border-[#14534B] text-[#16181A]' : 'bg-[#FAF9F6] border-[#DCDBD3] text-[#52575E]'
          }`}
        >
          <span>Low-Level Floor Guidance</span>
          <span className="font-mono">{guidance ? 'ON' : 'OFF'}</span>
        </button>

        <button
          type="button"
          onClick={() => setClearVestibule(!clearVestibule)}
          className={`w-full text-left px-3.5 py-2.5 rounded-md border text-xs font-medium flex items-center justify-between transition-colors ${
            clearVestibule ? 'bg-[#EBF2F8] border-[#1B4D7A] text-[#16181A]' : 'bg-[#FAF9F6] border-[#DCDBD3] text-[#52575E]'
          }`}
        >
          <span>Clear Vestibule Threshold</span>
          <span className="font-mono">{clearVestibule ? 'ON' : 'OFF'}</span>
        </button>

        <div className="bg-[#FAF9F6] border border-[#E2E0D8] rounded-md p-3.5 mt-auto">
          <div className="text-[11px] font-mono text-[#14534B] font-semibold mb-1">15-Second Crew Command</div>
          <p className="text-xs leading-relaxed text-[#52575E]">
            “Leave all bags. Follow green floor arrows to Door 2 and Door 3. Step clear toward the sidewalk side.”
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 12. Late-Night Lighting Temperature, CCTV & Help Point Preview             */
/* -------------------------------------------------------------------------- */
export function NightSafetySimulator() {
  const [kelvin, setKelvin] = useState(3400);
  const [cctv, setCctv] = useState(true);
  const [helpPoints, setHelpPoints] = useState(true);

  const tintHex =
    kelvin <= 3500 ? '#FDE6C4' : kelvin <= 4200 ? '#F5F0E6' : '#DCEAFF';
  const moodLabel =
    kelvin <= 3600
      ? 'Warm-Neutral · Optimal Night Calm & Legibility'
      : kelvin <= 4400
      ? 'Neutral Transition · Dusk Balanced'
      : 'Cold Blue · Harsh Glare & Mirror Windows';

  const cctvUniformity = cctv ? '100% Overlap (0 Blind Spots)' : 'Legacy Single Dome (32% Blind)';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-8 bg-[#12161C] border border-[#2C3542] rounded-md p-5 flex flex-col justify-between text-white">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs font-mono">
          <span className="tabular-nums text-[#E2E8F0]">{kelvin} K · CRI ≥ 85</span>
          <span className={kelvin <= 3600 ? 'text-[#86EFAC]' : kelvin <= 4400 ? 'text-[#FDE68A]' : 'text-[#93C5FD]'}>
            {moodLabel}
          </span>
        </div>

        <svg viewBox="0 0 680 210" className="w-full h-auto" role="img" aria-label="Late-night transit cabin lighting, CCTV coverage cones, and emergency call points">
          {/* Interior perspective background */}
          <rect x="20" y="16" width="640" height="170" rx="12" fill="#1D232C" stroke="#394452" strokeWidth="1.5" />

          {/* Indirect ceiling wash glow */}
          <rect x="30" y="22" width="620" height="158" rx="10" fill={tintHex} fillOpacity={kelvin > 4600 ? 0.16 : 0.24} />

          {/* Night windows */}
          {[56, 200, 344, 488].map((x) => (
            <rect key={x} x={x} y="48" width="122" height="58" rx="4" fill="#0B0F14" stroke="#475569" strokeWidth="1" />
          ))}

          {/* Continuous ceiling linear fixtures */}
          <rect x="44" y="24" width="592" height="8" rx="4" fill={tintHex} />

          {/* Low-level edge floor strip */}
          <rect x="44" y="172" width="592" height="4" rx="2" fill={tintHex} fillOpacity="0.85" />

          {/* Dual diagonal cross-firing CCTV cones */}
          {cctv && (
            <g>
              <circle cx="48" cy="40" r="6" fill="#38BDF8" />
              <polygon points="48,40 620,100 620,170 210,170" fill="#38BDF8" fillOpacity="0.10" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 3" />
              <circle cx="632" cy="40" r="6" fill="#38BDF8" />
              <polygon points="632,40 60,100 60,170 470,170" fill="#38BDF8" fillOpacity="0.10" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 3" />
            </g>
          )}

          {/* Illuminated Emergency Help Points */}
          {helpPoints &&
            [185, 470].map((x) => (
              <g key={x}>
                <rect x={x} y="106" width="14" height="32" rx="3" fill="#0F172A" stroke="#60A5FA" strokeWidth="2" />
                <circle cx={x + 7} cy="122" r="4" fill="#60A5FA" />
                <text x={x + 7} y="152" fontSize="8.5" textAnchor="middle" fill="#BFDBFE" fontFamily="IBM Plex Mono, monospace">HELP</text>
              </g>
            ))}

          {/* Subtle center sightline */}
          <line x1="340" y1="32" x2="340" y2="174" stroke="#FFFFFF" strokeOpacity="0.15" strokeWidth="1" strokeDasharray="3 4" />
        </svg>

        <div className="grid grid-cols-3 gap-4 pt-3 mt-2 border-t border-[#2C3542] text-xs">
          <div>
            <div className="text-[#94A3B8]">Floor Uniformity</div>
            <div className="font-mono font-semibold text-white mt-0.5 tabular-nums">150 lux · U₀ 0.72</div>
          </div>
          <div>
            <div className="text-[#94A3B8]">Surveillance</div>
            <div className="font-mono font-semibold text-white mt-0.5">{cctvUniformity}</div>
          </div>
          <div>
            <div className="text-[#94A3B8]">Call Spacing</div>
            <div className="font-mono font-semibold text-white mt-0.5 tabular-nums">{helpPoints ? '≤ 8 m + SMS ID' : 'Driver only'}</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 bg-white border border-[#DCDBD3] rounded-md p-5 flex flex-col gap-4">
        <div>
          <label className="flex items-center justify-between text-xs font-semibold text-[#16181A] mb-1.5">
            <span className="flex items-center gap-1.5"><SunMedium className="w-3.5 h-3.5 text-[#A85507]" /> Interior Color Temp</span>
            <span className="font-mono tabular-nums">{kelvin} K</span>
          </label>
          <input
            type="range"
            min={3000}
            max={6000}
            step={100}
            value={kelvin}
            onChange={(e) => setKelvin(Number(e.target.value))}
            className="w-full accent-[#14534B]"
          />
          <div className="flex justify-between text-[10px] text-[#6E737A] font-mono mt-1">
            <span>3000K Warm</span>
            <span>3500K Ideal</span>
            <span>6000K Harsh</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setCctv(!cctv)}
          className={`w-full text-left px-3.5 py-2.5 rounded-md border text-xs font-medium flex items-center justify-between transition-colors ${
            cctv ? 'bg-[#EBF2F8] border-[#1B4D7A] text-[#16181A]' : 'bg-[#FAF9F6] border-[#DCDBD3] text-[#52575E]'
          }`}
        >
          <span className="flex items-center gap-2"><Eye className="w-3.5 h-3.5" /> Diagonal CCTV Cones</span>
          <span className="font-mono">{cctv ? 'ON' : 'OFF'}</span>
        </button>

        <button
          type="button"
          onClick={() => setHelpPoints(!helpPoints)}
          className={`w-full text-left px-3.5 py-2.5 rounded-md border text-xs font-medium flex items-center justify-between transition-colors ${
            helpPoints ? 'bg-[#E8F2F0] border-[#14534B] text-[#16181A]' : 'bg-[#FAF9F6] border-[#DCDBD3] text-[#52575E]'
          }`}
        >
          <span className="flex items-center gap-2"><PhoneCall className="w-3.5 h-3.5" /> Backlit Help Points</span>
          <span className="font-mono">{helpPoints ? 'ON' : 'OFF'}</span>
        </button>

        <div className="bg-[#FAF9F6] border border-[#E2E0D8] rounded-md p-3.5 mt-auto flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#14534B] shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed text-[#52575E]">
            Separating calm “Speak to Staff” intercoms from emergency brake handles encourages earlier reporting before situations escalate.
          </p>
        </div>
      </div>
    </div>
  );
}
