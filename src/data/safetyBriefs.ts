import { Brief } from '../types/monograph';

export const SAFETY_BRIEFS: Brief[] = [
  {
    id: 'brief-11',
    number: '11',
    slug: 'emergency-evacuation-bottlenecks',
    category: 'safety',
    categoryLabel: 'Emergency & Life Safety',
    role: 'Public Safety Director',
    title: 'Evaluating Evacuation Bottlenecks & Visual Egress Guidance',
    shortTitle: 'Evacuation & Guidance',
    subtitle:
      'Removing crush-load pinch points in buses and trains through low-level photoluminescent path markings, anti-panic door ergonomics, and rehearsed crew protocols.',
    readMinutes: 6,
    keySpecs: [
      { label: '90% Egress Target', value: '≤ 90 s', context: 'Full crush-load bus / coach' },
      { label: 'Low-Level Strip Ht', value: '100–250 mm', context: 'Below rising smoke layer' },
      { label: 'Glow Duration', value: '≥ 60 min', context: 'ISO 16069 photoluminescent' },
      { label: 'Crew Decision Rule', value: '15 s assess', context: 'Evacuate vs. stay inside' },
    ],
    leadParagraph:
      'During smoke events, electrical fires, or collisions, overhead exit signs mounted at 2,100 mm vanish inside rising toxic haze within 30–45 seconds. Meanwhile, unfamiliar passengers hesitate before unfamiliar green break-glass release levers, stumble over unanchored luggage in vestibules, or cluster overwhelmingly at the single door they boarded through—turning survivable incidents into deadly crushes.',
    pullQuote: {
      text: 'Under adrenaline and low visibility, passengers do not read paragraph instructions—they follow light along the floor and clear human voices.',
      attribution: 'Transit Emergency Evacuation Doctrine',
    },
    simulatorTitle: 'Bus & Rail Emergency Egress Bottleneck Visualizer',
    simulatorCaption: 'Switch between an articulated city bus and an intercity rail coach, then toggle photoluminescent low-level guidance to compare pinch points and clearance time.',
    sections: [
      {
        heading: 'Primary Interior Evacuation Bottlenecks',
        paragraphs: [
          'Full-scale evacuation trials show that the slowest 20% of egress determines survival risk, driven repeatedly by four predictable physical and behavioral bottlenecks.',
        ],
        bullets: [
          {
            label: 'Entry-Door Bias (Herding Effect)',
            detail: 'Up to 72% of riders instinctively reverse toward the boarding door even when two unobstructed exits sit three meters behind them.',
          },
          {
            label: 'Vestibule Luggage Obstruction',
            detail: 'Loose rolling cases wedged inside gangway thresholds trip evacuees and halve effective flow rate from 1.2 pax/s/m down to 0.55.',
          },
          {
            label: 'Obscured Overhead Signage',
            detail: 'Smoke stratifies downward within seconds; roof-mounted fluorescent exit signs become unreadable long before kneeling or crawling riders reach doors.',
          },
          {
            label: 'Two-Step Release Confusion',
            detail: 'Unmarked rotary emergency handles requiring simultaneous push-lift-turn movements stall panicking commuters at locked air-assisted doors.',
          },
        ],
      },
      {
        heading: 'Visual Guidance Systems & Staff Response Protocol',
        paragraphs: [
          'Combining passive floor-level guidance with disciplined verbal command transforms chaotic flight into orderly rapid evacuation.',
        ],
        orderedSteps: [
          {
            step: '01',
            title: 'Continuous Low-Level Photoluminescent Flow Lines',
            detail: 'Mount non-electric glow-in-the-dark directional chevron strips along baseboard trim (100–250 mm off the floor) pointing continuously toward the nearest emergency exit and perimeter door frames. Charged by normal cabin LEDs; functions through total blackout.',
            metric: '−28% egress time in smoke',
          },
          {
            step: '02',
            title: 'Single-Motion High-Contrast Release Handles & Hammer Mounts',
            detail: 'Wrap emergency door override valves inside bright illuminated green housings requiring one unmistakable downward pull, accompanied by a tactile graphic sequence. Position glass-break hammers at seated reach on vertical structural pillars.',
          },
          {
            step: '03',
            title: '15-Second Triage & Trackside Safety Rule (Rail vs. Bus)',
            detail: 'Drivers and conductors execute immediate hazard check before opening doors: assess overhead power/third-rail live status, oncoming adjacent track trains, or highway traffic lane. Only release exits toward the protected safe side (non-traffic / non-track).',
          },
          {
            step: '04',
            title: 'Direct Voice Command + Sweeping Sweep-Down Protocol',
            detail: 'Assign crisp directive announcements ("Leave bags. Follow the green floor arrows to Door 2 and Door 3. Step down and move away from the vehicle.") while staff visually sweep wheelchair bays and lavatories last.',
          },
        ],
        table: {
          caption: 'Table 11.1 — Bottleneck Clearance Comparison (100 Passengers)',
          headers: ['Guidance Configuration', 'Door Bias (Front vs Rear)', 'Avg. Trip / Fall Events', 'Est. 90% Egress Time'],
          rows: [
            ['Standard overhead exit signs', '72% / 28%', '4–6 events (smoke)', '132 s'],
            ['+ Illuminated door perimeter strips', '60% / 40%', '2–3 events', '104 s'],
            ['+ Floor chevron path + directive voice', '46% / 54%', '0–1 event', '78 s'],
          ],
        },
      },
    ],
    actionItems: [
      {
        id: 'act-11-a',
        title: 'Install ISO 16069 photoluminescent floor strips',
        detail: 'Run continuous chevrons 150 mm above floor pointing toward nearest exit.',
        costTier: 'Low Cost',
        expectedImpact: 'Maintains orientation under total power loss & smoke',
      },
      {
        id: 'act-11-b',
        title: 'Frame emergency door overrides in backlit single-motion housings',
        detail: 'Replace cryptic recessed valves with unmistakable pull handles.',
        costTier: 'Moderate Retrofit',
        expectedImpact: 'Eliminates stalling at closed pneumatic doors',
      },
      {
        id: 'act-11-c',
        title: 'Run bi-annual 15-second crew egress & sweep drills',
        detail: 'Include explicit wheelchair-bay assistance and safe-side door unlocking.',
        costTier: 'Low Cost',
        expectedImpact: 'Consistent calm directive leadership under stress',
      },
    ],
    standardsReferenced: ['ISO 16069 Safety Way Guidance', 'EN 45545 Rail Fire Safety', 'FMVSS 217 Bus Exits'],
  },
  {
    id: 'brief-12',
    number: '12',
    slug: 'late-night-safety-lighting-cctv',
    category: 'safety',
    categoryLabel: 'Lighting & Urban Safety',
    role: 'Lighting & Urban Safety Specialist',
    title: 'Late-Night Safety: Lighting Temperature, CCTV & Help Points',
    shortTitle: 'Nighttime Safety & Lighting',
    subtitle:
      'Engineering circadian-calm yet highly legible evening cabins using 3300–3500K diffuse illumination, zero-blind-spot CCTV geometry, and unmistakable intercoms.',
    readMinutes: 6,
    image: '/src/assets/images/rail_safety_lighting_1797677784934.jpg',
    imageAlt: 'Spotless modern commuter rail car interior at late evening illuminated by warm-neutral 3500K recessed ceiling wash lighting and floor-level guidance strips.',
    imageCaption: 'Fig. 4 — Diffuse 3500K linear lighting eliminates dark harsh shadows and window-mirroring glare during late-night transit.',
    keySpecs: [
      { label: 'Night Color Temp', value: '3300–3500 K', context: 'Warm-neutral, CRI ≥ 85' },
      { label: 'Avg Floor Lux', value: '120–180 lux', context: 'Uniformity ratio ≥ 0.65' },
      { label: 'CCTV Coverage', value: '100% faces', context: 'Zero vertical blind spots' },
      { label: 'Help Point Reach', value: '≤ 8 m spacing', context: 'Full-duplex voice + LED beacon' },
    ],
    leadParagraph:
      'Empty late-night buses and trains trigger anxiety for two opposite lighting reasons. Dim, patchy fixtures cast heavy corners where people feel hidden; overly cold 6000K bluish fluorescent tubes turn windows into stark black mirrors while erasing facial warmth—making every rider look exhausted and isolated. Perceived personal safety relies on balanced brightness, crisp facial recognition, unobstructed end-to-end sightlines, and visible, dignified ways to reach a human instantly.',
    pullQuote: {
      text: 'The most reassuring safety feature at midnight is not a looming camera dome, but knowing every corner is brightly, gently lit and visible from anywhere in the car.',
      attribution: 'CPTED Urban Transit Safety Principle',
    },
    simulatorTitle: 'Nighttime Lighting Temperature, CCTV & Call-Point Preview',
    simulatorCaption: 'Adjust cabin color temperature (5000K → 3300K) and toggle diffuse wall-wash lighting, CCTV sightline cones, and illuminated call button locations.',
    sections: [
      {
        heading: 'Optimal Lighting Architecture After Dusk',
        paragraphs: [
          'Human visual perception at night balances security against eye strain. Transitioning smoothly via circadian dimming curves protects both driver/operator road vision and passenger comfort.',
        ],
        table: {
          caption: 'Table 12.1 — Transit Interior Color Temperature & Safety Matrix',
          headers: ['Service Period', 'Correlated Color Temp', 'Illuminance Target', 'Psychological & Functional Effect'],
          rows: [
            ['Daylight / Overcast', '4500–5000 K', '250–350 lux', 'Alertness; matches exterior sky balance'],
            ['Dusk / Evening Peak', '3800–4000 K', '180–220 lux', 'Smooth transition; reduces glass reflection'],
            ['Late Night (22:00–05:00)', '3300–3500 K (CRI ≥ 85)', '120–180 lux (U₀ ≥ 0.65)', 'Warm, legible faces; zero stark shadow traps'],
            ['Avoided Extreme', '6000 K+ harsh blue', 'Patchy < 60 lux edges', 'Mirror-black glass; heightened unease'],
          ],
        },
      },
      {
        heading: 'Zero-Blind-Spot CCTV & Emergency Call Button Design',
        paragraphs: [
          'Surveillance hardware fails psychologically when installed secretly or placed where tall passengers or luggage racks cast dead zones. Pair transparent visibility with unmistakable, non-intimidating help points.',
        ],
        orderedSteps: [
          {
            step: '01',
            title: 'Cross-Firing Dual-End Wide-Angle CCTV (2.8 mm + 120° FOV)',
            detail: 'Mount flush recessed low-profile dome cameras at diagonal opposite bulkheads (1,950–2,100 mm height) aimed down the center aisle plus dedicated downward lenses over boarding doors and wheelchair bays. Cross-overlapping cones eliminate blind pockets behind high-back seats.',
            metric: '0% seat-back shadow zones',
          },
          {
            step: '02',
            title: 'Full-Duplex Illuminated Passenger Help Points',
            detail: 'Space recessed help intercoms every 8 m inside rail cars and near both doors + wheelchair bay inside buses. Feature a warm backlit blue ring ("Speak to Operator"), braille label, crisp two-way voice echo cancellation, and quiet flashing interior confirmation beacon once pressed.',
            metric: '1-press direct voice link',
          },
          {
            step: '03',
            title: 'Eliminate Reflective Window Glare & Tall Opaque Partitions',
            detail: 'Angle recessed linear fixtures inward onto ceiling coves and upper side panels (indirect bounce) rather than aiming bare LEDs directly into windows. Replace solid bulkhead screens behind drivers with clear laminated glass maintaining end-to-end visual sightlines.',
            metric: 'Unbroken longitudinal sightline',
          },
          {
            step: '04',
            title: 'Subtle Silent Alert Mode & Recorded Assurance',
            detail: 'In addition to live voice intercoms, provide discreet silent QR/SMS reporting decals listing the exact car number prominently (e.g., "Car 428") so anxious riders can alert transit control silently without provoking a nearby aggressor.',
            metric: 'Discreet non-escalatory option',
          },
        ],
      },
    ],
    actionItems: [
      {
        id: 'act-12-a',
        title: 'Standardize 3300–3500K CRI ≥ 85 diffuse night LED wash',
        detail: 'Replace cold 6000K bare strips and enforce ≥ 0.65 floor uniformity.',
        costTier: 'Low Cost',
        expectedImpact: 'Eliminates harsh mirror glass & shadowed corners',
      },
      {
        id: 'act-12-b',
        title: 'Add overlapping diagonal CCTV covering doors & rear bay',
        detail: 'Include live health monitoring so dead cameras never ride unnoticed.',
        costTier: 'Moderate Retrofit',
        expectedImpact: '100% cabin & doorway facial capture',
      },
      {
        id: 'act-12-c',
        title: 'Install glowing intercom help points + silent car-number text decal',
        detail: 'Separate emergency stop brake pull from non-emergency "Talk to Staff" button.',
        costTier: 'Moderate Retrofit',
        expectedImpact: 'Lowers reluctance to call for help promptly',
      },
    ],
    standardsReferenced: ['EN 13272 Rail Vehicle Lighting', 'CPTED Transit Principles', 'EN 50155 CCTV Spec'],
  },
];
