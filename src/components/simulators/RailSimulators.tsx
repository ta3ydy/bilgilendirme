import React, { useState } from 'react';
import { Wifi, Radio, CheckCircle2, AlertTriangle, Droplets, Volume2, ArrowLeft, ArrowRight } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* 06. Train Seating & Luggage Rack Configuration Compare                     */
/* -------------------------------------------------------------------------- */
const LUGGAGE_MODES = [
  {
    id: 'legacy',
    label: 'Legacy Solid Rack',
    pitch: 860,
    overheadL: 1850,
    towerL: 860,
    underSeatL: 1000,
    aisleBlock: 'Frequent',
    note: 'Shallow opaque metal rack hides bags and forces bulky cabin spinners directly into footwells and doorways.',
  },
  {
    id: 'cantilever',
    label: 'Cantilever + Tower',
    pitch: 910,
    overheadL: 2640,
    towerL: 2100,
    underSeatL: 1500,
    aisleBlock: 'Low',
    note: '520 mm glass-bottom overhead racks keep suitcases in visual sightline while open vestibule towers handle checked bags.',
  },
  {
    id: 'hybrid',
    label: 'Full Hybrid Bay',
    pitch: 920,
    overheadL: 2780,
    towerL: 2420,
    underSeatL: 2680,
    aisleBlock: 'Eliminated',
    note: 'Wall C-cantilever brackets open continuous under-seat cavities plus back-to-back pyramidal bag voids with zero legroom loss.',
  },
];

export function LuggageRackSimulator() {
  const [modeIdx, setModeIdx] = useState(2);
  const mode = LUGGAGE_MODES[modeIdx];
  const totalL = mode.overheadL + mode.towerL + mode.underSeatL;
  const perPax = Math.round(totalL / 64);

  return (
    <div className="bg-[#FAF9F6] border border-[#DCDBD3] rounded-md p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-1 p-1 bg-[#EEEEE9] rounded-md">
          {LUGGAGE_MODES.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setModeIdx(idx)}
              className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap transition-colors ${
                modeIdx === idx ? 'bg-white text-[#16181A] shadow-sm' : 'text-[#52575E]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div className="text-xs font-mono text-[#1B4D7A] tabular-nums">
          64-Seat Coach · {perPax} L / Passenger
        </div>
      </div>

      <svg viewBox="0 0 700 220" className="w-full h-auto" role="img" aria-label="Side cutaway diagram comparing intercity train luggage rack capacity">
        {/* Coach Carbody Cutaway */}
        <rect x="20" y="18" width="660" height="175" rx="16" fill="#FFFFFF" stroke="#1B4D7A" strokeWidth="2.5" />
        {/* Floor */}
        <line x1="22" y1="168" x2="678" y2="168" stroke="#2F3E4E" strokeWidth="2.5" />

        {/* Overhead rack */}
        <rect
          x="145"
          y="42"
          width="425"
          height={modeIdx === 0 ? 12 : 18}
          rx="3"
          fill={modeIdx === 0 ? '#CBD5E1' : '#EBF2F8'}
          stroke="#1B4D7A"
          strokeWidth="1.5"
        />
        <text x="358" y="36" fontSize="9.5" textAnchor="middle" fill="#1B4D7A" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
          {modeIdx === 0 ? '360 mm SOLID RACK (LOW SIGHT)' : '520 mm LAMINATED GLASS CANTILEVER (5° TILT)'}
        </text>

        {/* Overhead suitcases */}
        {[162, 222, 290, 360, 428, 495].map((x, idx) => (
          <rect
            key={x}
            x={x}
            y={modeIdx === 0 ? 28 : 26}
            width={modeIdx === 0 && idx > 3 ? 0 : 42}
            height={modeIdx === 0 ? 14 : 16}
            rx="2"
            fill="#1B4D7A"
            fillOpacity={modeIdx === 0 ? 0.45 : 0.72}
          />
        ))}

        {/* Vestibule Vertical Tower */}
        <rect x="44" y="54" width="76" height="114" rx="4" fill={modeIdx >= 1 ? '#E8F2F0' : '#F2F1EC'} stroke={modeIdx >= 1 ? '#14534B' : '#94A3B8'} strokeWidth="1.8" />
        {[88, 128].map((y) => (
          <line key={y} x1="46" y1={y} x2="118" y2={y} stroke={modeIdx >= 1 ? '#14534B' : '#94A3B8'} strokeWidth="1.5" />
        ))}
        {/* Checked cases in tower */}
        {modeIdx >= 1 && (
          <>
            <rect x="52" y="133" width="60" height="30" rx="3" fill="#14534B" fillOpacity="0.7" />
            <rect x="52" y="94" width="54" height="29" rx="3" fill="#14534B" fillOpacity="0.58" />
            {modeIdx === 2 && <rect x="56" y="60" width="46" height="24" rx="3" fill="#14534B" fillOpacity="0.45" />}
          </>
        )}
        <text x="82" y="185" fontSize="9" textAnchor="middle" fill="#14534B" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
          {modeIdx >= 1 ? 'OPEN TOWER' : 'BULKHEAD'}
        </text>

        {/* Seats & Under-Seat Cavity */}
        {[175, 290, 405, 520].map((x, idx) => (
          <g key={x}>
            {/* Seat frame */}
            <path
              d={`M${x} 95 L${x + 12} 95 L${x + 18} 134 L${x + 56} 134 L${x + 56} 144 L${x + 12} 144 L${x} 95 Z`}
              fill="#2F3E4E"
            />
            {/* Legacy boxed feet vs cantilever open under-seat */}
            {modeIdx === 0 ? (
              <rect x={x + 12} y="144" width="44" height="24" fill="#CBD5E1" />
            ) : (
              <rect x={x + 18} y="146" width="38" height="19" rx="2" fill="#1B4D7A" fillOpacity="0.6" />
            )}
            {/* Back-to-back pyramid void in Hybrid */}
            {modeIdx === 2 && idx === 1 && (
              <polygon points={`${x + 56},168 ${x + 88},112 ${x + 112},168`} fill="#E8F2F0" stroke="#14534B" strokeWidth="1.5" />
            )}
          </g>
        ))}

        {/* Pitch arrow */}
        <line x1="185" y1="182" x2="298" y2="182" stroke="#16181A" strokeWidth="1.2" />
        <text x="242" y="206" fontSize="9.5" textAnchor="middle" fill="#16181A" fontFamily="IBM Plex Mono, monospace">
          Pitch: {mode.pitch} mm
        </text>
        <text x="460" y="206" fontSize="9.5" textAnchor="middle" fill="#52575E" fontFamily="IBM Plex Mono, monospace">
          {modeIdx === 2 ? 'Cantilevered Under-Seat + Pyramid Bay' : modeIdx === 1 ? 'Open Under-Seat Pedestal Clear' : 'Boxed Seat Pedestals'}
        </text>
      </svg>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 mt-4 border-t border-[#E6E4DC]">
        <div>
          <div className="text-xs text-[#52575E]">Overhead Volume</div>
          <div className="text-lg font-mono font-semibold tabular-nums text-[#16181A]">{mode.overheadL.toLocaleString()} L</div>
        </div>
        <div>
          <div className="text-xs text-[#52575E]">Tower Volume</div>
          <div className="text-lg font-mono font-semibold tabular-nums text-[#16181A]">{mode.towerL.toLocaleString()} L</div>
        </div>
        <div>
          <div className="text-xs text-[#52575E]">Under-Seat Bay</div>
          <div className="text-lg font-mono font-semibold tabular-nums text-[#16181A]">{mode.underSeatL.toLocaleString()} L</div>
        </div>
        <div>
          <div className="text-xs text-[#52575E]">Aisle Blockage</div>
          <div className={`text-lg font-mono font-semibold ${mode.aisleBlock === 'Eliminated' ? 'text-[#166534]' : mode.aisleBlock === 'Low' ? 'text-[#1B4D7A]' : 'text-[#9B2226]'}`}>
            {mode.aisleBlock}
          </div>
        </div>
      </div>
      <p className="text-xs text-[#52575E] mt-3">{mode.note}</p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 07. High-Speed Rail RF & Tunnel Handover Simulator                         */
/* -------------------------------------------------------------------------- */
export function HsrConnectivitySimulator() {
  const [speed, setSpeed] = useState(280);
  const [env, setEnv] = useState<'open' | 'tunnel' | 'cutting'>('open');
  const [rfGlass, setRfGlass] = useState(true);
  const [leakyFeeder, setLeakyFeeder] = useState(true);
  const [bonding, setBonding] = useState(true);
  const [edgeCache, setEdgeCache] = useState(false);

  const handoverPerMin = Number(((speed / 3.6) / 1800 * 60).toFixed(1));
  const dopplerHz = Math.round((speed / 3.6) / 3e8 * 3.5e9);

  let signalDbm = -72;
  if (env === 'cutting') signalDbm -= 14;
  if (env === 'tunnel') signalDbm -= leakyFeeder ? 10 : 48;
  if (!rfGlass) signalDbm -= 18;
  if (bonding) signalDbm += 9;
  signalDbm = Math.min(-55, Math.max(-124, signalDbm));

  let throughputMbps = env === 'tunnel' && !leakyFeeder ? 0 : bonding ? 340 : 48;
  if (!rfGlass && !bonding) throughputMbps = Math.round(throughputMbps * 0.25);
  if (speed > 260 && !bonding) throughputMbps = Math.round(throughputMbps * 0.6);
  if (env === 'cutting' && !bonding) throughputMbps = Math.round(throughputMbps * 0.55);
  if (edgeCache && throughputMbps > 0) throughputMbps = Math.round(throughputMbps * 1.25);

  const healthy = signalDbm >= -92 && throughputMbps >= 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-8 bg-[#FAF9F6] border border-[#DCDBD3] rounded-md p-5 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="text-xs font-mono text-[#52575E] tabular-nums">
            Speed: {speed} km/h · Doppler @ 3.5 GHz: ±{dopplerHz} Hz
          </div>
          <div className={`text-xs font-medium flex items-center gap-1 ${healthy ? 'text-[#166534]' : 'text-[#9B2226]'}`}>
            {healthy ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
            {throughputMbps === 0 ? 'Signal Blackout' : healthy ? 'Stable Broadband' : 'Degraded Link'}
          </div>
        </div>

        <svg viewBox="0 0 680 185" className="w-full h-auto" role="img" aria-label="High-speed rail radio coverage and tunnel leaky feeder diagram">
          {/* Tunnel bore */}
          {env === 'tunnel' && (
            <g>
              <rect x="0" y="18" width="680" height="128" fill="#E3E2DC" />
              <line x1="0" y1="32" x2="680" y2="32" stroke={leakyFeeder ? '#14534B' : '#94A3B8'} strokeWidth={leakyFeeder ? '4' : '1.5'} strokeDasharray={leakyFeeder ? '10 4' : '4 4'} />
              <text x="340" y="27" fontSize="9.5" textAnchor="middle" fill={leakyFeeder ? '#14534B' : '#9B2226'} fontFamily="IBM Plex Mono, monospace" fontWeight="600">
                {leakyFeeder ? '5G LEAKY FEEDER RADIATING CABLE (ACTIVE)' : 'CONCRETE TUNNEL BORE — NO REPEATER'}
              </text>
            </g>
          )}
          {/* Track bed */}
          <rect x="0" y="146" width="680" height="18" fill="#D4D2C9" />
          <line x1="0" y1="146" x2="680" y2="146" stroke="#2F3E4E" strokeWidth="2.5" />

          {/* Trackside cell masts */}
          {env !== 'tunnel' && [120, 340, 560].map((cx) => (
            <g key={cx}>
              <line x1={cx} y1="146" x2={cx} y2="48" stroke="#52575E" strokeWidth="2" />
              <circle cx={cx} cy="48" r="5" fill="#1B4D7A" />
              <circle cx={cx} cy="48" r="24" fill="none" stroke="#1B4D7A" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="3 3" />
            </g>
          ))}

          {/* High-speed train */}
          <path d="M180 142 L225 92 L485 92 L515 112 L515 142 Z" fill="#FFFFFF" stroke="#1B4D7A" strokeWidth="2.5" />
          {/* Windows */}
          {[250, 300, 350, 400, 450].map((wx) => (
            <rect
              key={wx}
              x={wx}
              y="102"
              width="36"
              height="20"
              rx="2"
              fill={rfGlass ? '#EBF2F8' : '#94A3B8'}
              stroke={rfGlass ? '#1B4D7A' : '#52575E'}
              strokeWidth="1.2"
            />
          ))}
          {/* Roof MIMO pods */}
          {bonding && (
            <>
              <path d="M270 92 L280 82 L294 82 L302 92 Z" fill="#14534B" />
              <path d="M410 92 L420 82 L434 82 L442 92 Z" fill="#14534B" />
              <text x="356" y="79" fontSize="9" textAnchor="middle" fill="#14534B" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
                DUAL ROOF MIMO + SD-WAN
              </text>
            </>
          )}
        </svg>

        <div className="grid grid-cols-3 gap-4 pt-4 mt-3 border-t border-[#E6E4DC]">
          <div>
            <div className="text-xs text-[#52575E]">Effective Signal</div>
            <div className={`text-xl font-mono font-semibold tabular-nums ${signalDbm >= -92 ? 'text-[#166534]' : 'text-[#9B2226]'}`}>
              {signalDbm} dBm
            </div>
          </div>
          <div>
            <div className="text-xs text-[#52575E]">Handover Rate</div>
            <div className="text-xl font-mono font-semibold tabular-nums text-[#16181A]">
              {handoverPerMin}/min
            </div>
          </div>
          <div>
            <div className="text-xs text-[#52575E]">Coach Bandwidth</div>
            <div className="text-xl font-mono font-semibold tabular-nums text-[#1B4D7A]">
              {throughputMbps} Mbps
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 bg-white border border-[#DCDBD3] rounded-md p-5 flex flex-col gap-3.5">
        <div>
          <label className="flex justify-between text-xs font-medium text-[#16181A] mb-1.5">
            <span>Train Velocity</span>
            <span className="font-mono tabular-nums">{speed} km/h</span>
          </label>
          <input
            type="range"
            min={80}
            max={340}
            step={10}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full accent-[#1B4D7A]"
          />
        </div>

        <div className="grid grid-cols-3 gap-1 p-1 bg-[#F2F1EC] rounded-md">
          {[
            { id: 'open', label: 'Open' },
            { id: 'cutting', label: 'Cutting' },
            { id: 'tunnel', label: 'Tunnel' },
          ].map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => setEnv(e.id as 'open' | 'tunnel' | 'cutting')}
              className={`py-1.5 text-xs font-medium rounded transition-colors ${env === e.id ? 'bg-white text-[#16181A] shadow-sm' : 'text-[#52575E]'}`}
            >
              {e.label}
            </button>
          ))}
        </div>

        <div className="space-y-2 pt-2 border-t border-[#ECEAE3]">
          {[
            { label: 'Roof MIMO + Multi-SIM Bond', active: bonding, toggle: () => setBonding(!bonding), icon: Radio },
            { label: 'Laser-Etched RF Glass', active: rfGlass, toggle: () => setRfGlass(!rfGlass), icon: Wifi },
            { label: 'Tunnel Leaky Feeder Cable', active: leakyFeeder, toggle: () => setLeakyFeeder(!leakyFeeder), icon: Radio },
            { label: 'Onboard SSD Edge Cache', active: edgeCache, toggle: () => setEdgeCache(!edgeCache), icon: Wifi },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={opt.toggle}
              className={`w-full text-left px-3 py-2 rounded-md border text-xs font-medium flex items-center justify-between transition-colors ${
                opt.active ? 'bg-[#EBF2F8] border-[#1B4D7A] text-[#16181A]' : 'bg-[#FAF9F6] border-[#DCDBD3] text-[#52575E]'
              }`}
            >
              <span>{opt.label}</span>
              <span className="font-mono">{opt.active ? 'ON' : 'OFF'}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 08. IoT Smart Restroom Monitoring & Rapid-Clean Protocol                   */
/* -------------------------------------------------------------------------- */
const RESTROOM_SCENARIOS = [
  {
    id: 'nominal',
    label: 'Nominal Operation',
    voc: '1.8 ppm',
    soap: 78,
    paper: 84,
    water: 72,
    cycles: 14,
    fan: '35% Base',
    sla: 'Routine (next hub)',
    protocol: 'Door exterior displays Vacant. Exhaust maintains subtle negative pressure (-4 Pa). No dispatch needed.',
    severity: 'ok' as const,
  },
  {
    id: 'surge',
    label: 'Peak Usage Surge',
    voc: '6.4 ppm',
    soap: 34,
    paper: 29,
    water: 51,
    cycles: 38,
    fan: '75% Ramp',
    sla: 'Queue Clean (25 min)',
    protocol: 'Cycle threshold (35) exceeded. Task added to Coach 4 attendant tablet for standard 3.5-min color-coded wipe-down.',
    severity: 'warn' as const,
  },
  {
    id: 'odor',
    label: 'Odor Spike Alert',
    voc: '11.2 ppm',
    soap: 41,
    paper: 22,
    water: 48,
    cycles: 29,
    fan: '100% Boost',
    sla: 'Priority Dispatch (12 min)',
    protocol: 'VOC > 8 ppm sustained 3 min. Extractor boosts to 100%, trap enzyme doses automatically, and attendant is dispatched with fresh kit.',
    severity: 'alert' as const,
  },
  {
    id: 'consumable',
    label: 'Consumable Low',
    voc: '2.9 ppm',
    soap: 11,
    paper: 9,
    water: 18,
    cycles: 31,
    fan: '40% Base',
    sla: 'Refill Alert (18 min)',
    protocol: 'Ultrasonic ToF level fell below 15%. Cartridge refill bundle (soap + twin roll) queued before next boarding stop.',
    severity: 'warn' as const,
  },
];

export function RestroomIotSimulator() {
  const [scenarioIdx, setScenarioIdx] = useState(2);
  const s = RESTROOM_SCENARIOS[scenarioIdx];

  return (
    <div className="bg-[#FAF9F6] border border-[#DCDBD3] rounded-md p-5">
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EEEEE9] rounded-md mb-5">
        {RESTROOM_SCENARIOS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setScenarioIdx(idx)}
            className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap transition-colors ${
              scenarioIdx === idx ? 'bg-white text-[#16181A] shadow-sm' : 'text-[#52575E]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { label: 'NH₃ / H₂S VOC', value: s.voc, warn: s.severity === 'alert' },
            { label: 'Soap Level', value: `${s.soap}%`, warn: s.soap < 15 },
            { label: 'Tissue Roll', value: `${s.paper}%`, warn: s.paper < 15 },
            { label: 'Water Tank', value: `${s.water}%`, warn: s.water < 20 },
            { label: 'Cycles Since Clean', value: `${s.cycles} / 35`, warn: s.cycles >= 35 },
            { label: 'Exhaust Fan', value: s.fan, warn: false },
          ].map((tile) => (
            <div
              key={tile.label}
              className={`bg-white border rounded-md p-3.5 ${
                tile.warn ? 'border-[#A85507]' : 'border-[#DCDBD3]'
              }`}
            >
              <div className="text-[11px] text-[#52575E]">{tile.label}</div>
              <div className={`text-lg font-mono font-semibold mt-1 tabular-nums ${tile.warn ? 'text-[#A85507]' : 'text-[#16181A]'}`}>
                {tile.value}
              </div>
              <div className="text-[10px] mt-0.5 text-[#6E737A]">
                {tile.warn ? '▲ Above / Below Threshold' : '● Within Spec'}
              </div>
            </div>
          ))}
        </div>

        <div className="md:col-span-5 bg-white border border-[#DCDBD3] rounded-md p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono mb-2">
              <Droplets className="w-3.5 h-3.5 text-[#1B4D7A]" />
              <span className="text-[#52575E]">Coach 04 · Automated Protocol</span>
            </div>
            <div className={`text-base font-serif font-semibold mb-2 ${
              s.severity === 'alert' ? 'text-[#9B2226]' : s.severity === 'warn' ? 'text-[#A85507]' : 'text-[#166534]'
            }`}>
              SLA: {s.sla}
            </div>
            <p className="text-xs leading-relaxed text-[#52575E]">{s.protocol}</p>
          </div>
          <div className="pt-3 mt-4 border-t border-[#ECEAE3] text-[11px] text-[#52575E] flex items-center justify-between">
            <span>Zero cameras · MQTT telemetry</span>
            <span className="font-mono text-[#16181A]">NFC Reset</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 09. Ergonomic Train Seat Anatomy & Zero-Intrusion Recline                  */
/* -------------------------------------------------------------------------- */
const SEAT_ZONES = [
  {
    id: 'lumbar',
    label: 'Sliding-Pan Lumbar Support',
    spec: '105–112° spine angle · 55 mm forward slide',
    detail: 'Rigid composite shell stays stationary so reclining never steals knee room from the passenger seated behind. Lower pan glides smoothly forward.',
  },
  {
    id: 'headrest',
    label: 'Winged Acoustic Headrest',
    spec: '18° inward ear wings · washable wool cover',
    detail: 'Subtle lateral bolster supports resting necks while passively shielding side chatter without creating bulky tunnel walls.',
  },
  {
    id: 'power',
    label: 'Front-Edge Accessible Power Pod',
    spec: '65W USB-C PD + Universal AC · knee height',
    detail: 'Mounted directly on the forward cushion bezel angled 30° upward with subtle warm ring lighting—ending blind floor-level reaching.',
  },
  {
    id: 'tray',
    label: 'Dual-Pivot Fixed Tray Table',
    spec: '410 × 270 mm · 18 kg load · anti-slide edge',
    detail: 'Anchored to the stationary lower frame rather than a flexing seatback. Holds a 16-inch laptop and mug steady over track switches.',
  },
];

export function ErgonomicSeatSimulator() {
  const [zoneIdx, setZoneIdx] = useState(0);
  const [recline, setRecline] = useState(30); // 0 to 100%
  const zone = SEAT_ZONES[zoneIdx];

  const slideX = recline * 0.22; // seat pan glides forward
  const backTilt = recline * 0.08;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-[#FAF9F6] border border-[#DCDBD3] rounded-md p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs font-mono text-[#52575E] mb-2">
          <span>Side Elevation · Zero-Intrusion Shell</span>
          <span className="tabular-nums text-[#166534]">Rear Knee Intrusion: 0 mm</span>
        </div>

        <svg viewBox="0 0 460 260" className="w-full h-auto" role="img" aria-label="Ergonomic train passenger seat anatomy diagram">
          {/* Floor */}
          <line x1="20" y1="226" x2="440" y2="226" stroke="#2F3E4E" strokeWidth="2.5" />

          {/* Stationary outer composite shell */}
          <path d="M120 44 L144 44 Q158 140 165 190 L225 190 L225 224 L152 224 L120 44 Z" fill="#DDE2E7" stroke="#2F3E4E" strokeWidth="2" />

          {/* Moving inner seat cushion & lumbar */}
          <g>
            {/* Headrest */}
            <rect
              x={145 + backTilt * 0.4}
              y="48"
              width="28"
              height="38"
              rx="8"
              fill={zoneIdx === 1 ? '#1B4D7A' : '#4B5E71'}
              className="cursor-pointer"
              onClick={() => setZoneIdx(1)}
            />
            {/* Articulated backrest */}
            <path
              d={`M${150 + backTilt * 0.5} 88 L${172 + backTilt * 0.5} 88 L${190 + slideX * 0.5} 166 L${165 + slideX * 0.5} 166 Z`}
              fill={zoneIdx === 0 ? '#1B4D7A' : '#2F3E4E'}
              className="cursor-pointer"
              onClick={() => setZoneIdx(0)}
            />
            {/* Sliding seat pan */}
            <rect
              x={162 + slideX}
              y="162"
              width="102"
              height="24"
              rx="8"
              fill={zoneIdx === 0 ? '#1B4D7A' : '#2F3E4E'}
              className="cursor-pointer"
              onClick={() => setZoneIdx(0)}
            />
          </g>

          {/* Front-edge power pod */}
          <rect
            x="248"
            y="182"
            width="28"
            height="18"
            rx="4"
            fill={zoneIdx === 2 ? '#14534B' : '#94A3B8'}
            stroke="#16181A"
            strokeWidth="1"
            className="cursor-pointer"
            onClick={() => setZoneIdx(2)}
          />
          <text x="290" y="195" fontSize="9.5" fill={zoneIdx === 2 ? '#14534B' : '#52575E'} fontFamily="IBM Plex Mono, monospace" fontWeight="600">
            USB-C / AC
          </text>

          {/* Fixed frame tray table mounted from rear shell */}
          <g className="cursor-pointer" onClick={() => setZoneIdx(3)}>
            <rect x="64" y="128" width="58" height="9" rx="2" fill={zoneIdx === 3 ? '#14534B' : '#64748B'} />
            <text x="48" y="118" fontSize="9" fill={zoneIdx === 3 ? '#14534B' : '#52575E'} fontFamily="IBM Plex Mono, monospace">
              Rigid Tray
            </text>
          </g>

          {/* Rear boundary reference line proving zero intrusion */}
          <line x1="118" y1="30" x2="118" y2="225" stroke="#166534" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="112" y="25" fontSize="9" textAnchor="end" fill="#166534" fontFamily="IBM Plex Mono, monospace">
            Fixed rear plane
          </text>
        </svg>

        <div className="pt-3 border-t border-[#E6E4DC]">
          <label className="flex justify-between text-xs font-medium text-[#16181A] mb-1.5">
            <span>Cushion Slide Recline Position</span>
            <span className="font-mono tabular-nums">{recline}% ({Math.round(105 + recline * 0.07)}° spine angle)</span>
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={recline}
            onChange={(e) => setRecline(Number(e.target.value))}
            className="w-full accent-[#1B4D7A]"
          />
        </div>
      </div>

      <div className="lg:col-span-5 bg-white border border-[#DCDBD3] rounded-md p-5 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          {SEAT_ZONES.map((z, idx) => (
            <button
              key={z.id}
              type="button"
              onClick={() => setZoneIdx(idx)}
              className={`w-full text-left px-3.5 py-2.5 rounded-md border transition-colors ${
                zoneIdx === idx
                  ? 'bg-[#EBF2F8] border-[#1B4D7A] text-[#16181A]'
                  : 'bg-[#FAF9F6] border-[#DCDBD3] text-[#52575E] hover:border-[#A8A69B]'
              }`}
            >
              <div className="text-xs font-semibold">{z.label}</div>
              <div className="text-[11px] font-mono text-[#52575E] mt-0.5">{z.spec}</div>
            </button>
          ))}
        </div>

        <div className="pt-3 border-t border-[#ECEAE3]">
          <div className="text-xs font-semibold text-[#16181A] mb-1">{zone.label}</div>
          <p className="text-xs leading-relaxed text-[#52575E]">{zone.detail}</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. Multilingual PID & Delay Anxiety Display Simulator                     */
/* -------------------------------------------------------------------------- */
const PID_STATES = [
  {
    id: 'ontime',
    label: 'On Time',
    statusText: 'ON TIME',
    colorClass: 'text-[#86EFAC]',
    icon: 'check',
    station: 'Central Station',
    eta: '2 min',
    doorSide: 'left' as const,
    detail: 'Transfers: Metro Line 1 · Regional Rail',
    localDetail: 'Anschluss: U-Bahn Linie 1 · Regionalbahn',
    audio: '[Soft Chime] Next stop: Central Station in 2 minutes. Doors open on the left.',
  },
  {
    id: 'delay',
    label: 'Delay (+8m)',
    statusText: 'DELAYED +8 MIN',
    colorClass: 'text-[#FCD34D]',
    icon: 'warn',
    station: 'Central Station',
    eta: '14:22',
    doorSide: 'left' as const,
    detail: 'Waiting for clear signal ahead. Next update in 3 min.',
    localDetail: 'Warten auf freies Signal. Nächstes Update in 3 Min.',
    audio: '[Two-Tone Chime] We are delayed by 8 minutes due to a signal ahead. Estimated arrival at Central Station is 14:22. Next update in 3 minutes.',
  },
  {
    id: 'platform',
    label: 'Platform Change',
    statusText: 'TRACK CHANGE',
    colorClass: 'text-[#FDE047]',
    icon: 'swap',
    station: 'Airport Express Transfer',
    eta: 'Track 4B',
    doorSide: 'right' as const,
    detail: 'Step-free lift located at Car 2 south exit.',
    localDetail: 'Aufzug am Ausgang Süd (Wagen 2).',
    audio: '[Chime] Transfer update: The Airport Express now departs from Track 4B. Use the south elevator directly opposite Car 2.',
  },
  {
    id: 'hold',
    label: 'Unscheduled Hold',
    statusText: 'BRIEF HOLD',
    colorClass: 'text-[#FCA5A5]',
    icon: 'warn',
    station: 'Approaching Northbridge',
    eta: 'Holding',
    doorSide: 'left' as const,
    detail: 'Doors remain locked for safety. Resuming shortly.',
    localDetail: 'Türen bleiben geschlossen. Weiterfahrt in Kürze.',
    audio: '[Calm Voice within 90s] We are stopped briefly while track control clears the section ahead. Please keep doors clear; we will update you in 3 minutes.',
  },
];

export function PidDisplaySimulator() {
  const [stateIdx, setStateIdx] = useState(1);
  const [bilingual, setBilingual] = useState(true);
  const st = PID_STATES[stateIdx];

  return (
    <div className="bg-[#FAF9F6] border border-[#DCDBD3] rounded-md p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EEEEE9] rounded-md">
          {PID_STATES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setStateIdx(idx)}
              className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap transition-colors ${
                stateIdx === idx ? 'bg-white text-[#16181A] shadow-sm' : 'text-[#52575E]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setBilingual(!bilingual)}
          className="px-3 py-1.5 text-xs font-medium bg-white border border-[#DCDBD3] rounded-md text-[#16181A] hover:bg-[#F2F1EC]"
        >
          {bilingual ? 'Mode: Bilingual (EN + DE)' : 'Mode: English Only'}
        </button>
      </div>

      {/* Overhead Anti-Glare High-Contrast Matte TFT PID Mockup */}
      <div className="bg-[#11161D] text-[#F5F7FA] rounded-lg border border-[#2C3542] p-6 shadow-inner">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Static Left Anchor (65%) */}
          <div className="md:col-span-8 space-y-2 md:border-r md:border-[#2C3542] md:pr-6">
            <div className="flex items-center justify-between gap-2 text-xs font-mono">
              <span className={`font-semibold tracking-wider ${st.colorClass}`}>
                {st.icon === 'check' ? '● ' : '▲ '}
                {st.statusText}
              </span>
              <span className="text-[#9AA6B2]">WCAG ≥ 10:1 · Matte Night Luminance</span>
            </div>
            <div className="text-2xl sm:text-3xl font-sans font-semibold tracking-tight text-white">
              {st.station}
            </div>
            <div className="text-sm text-[#D1D7DE]">{st.detail}</div>
            {bilingual && <div className="text-xs text-[#9AA6B2] italic">{st.localDetail}</div>}
          </div>

          {/* Right Dynamic Anchor (35%) */}
          <div className="md:col-span-4 flex flex-col items-start md:items-end justify-center gap-3">
            <div className="text-left md:text-right">
              <div className="text-[11px] font-mono text-[#9AA6B2]">ETA / Info</div>
              <div className="text-3xl font-mono font-semibold text-white tabular-nums">{st.eta}</div>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono bg-[#1D2530] border border-[#323E4E] px-3 py-1.5 rounded text-white">
              {st.doorSide === 'left' ? <ArrowLeft className="w-4 h-4 text-[#86EFAC]" /> : <ArrowRight className="w-4 h-4 text-[#86EFAC]" />}
              <span>Doors {st.doorSide === 'left' ? 'Left' : 'Right'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Audio Script Card */}
      <div className="bg-white border border-[#DCDBD3] rounded-md p-4 flex items-start gap-3">
        <Volume2 className="w-4 h-4 text-[#1B4D7A] shrink-0 mt-0.5" />
        <div>
          <div className="text-[11px] font-mono text-[#52575E] mb-0.5">Paired Automated Voice Script</div>
          <p className="text-xs leading-relaxed text-[#16181A]">{st.audio}</p>
        </div>
      </div>
    </div>
  );
}
