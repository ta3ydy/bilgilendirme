import { Brief } from '../types/monograph';

export const BUS_BRIEFS: Brief[] = [
  {
    id: 'brief-01',
    number: '01',
    slug: 'peak-hour-overcrowding',
    category: 'bus',
    categoryLabel: 'City Bus Operations',
    role: 'Urban Transit Engineer',
    title: 'Peak-Hour Overcrowding & Passenger Flow Recovery',
    shortTitle: 'Overcrowding & Flow',
    subtitle:
      'Diagnosing the compounding feedback loop behind bus bunching and doorway stagnation, with five low-cost operational and interior interventions.',
    readMinutes: 6,
    image: '/src/assets/images/bus_interior_editorial_1797677784396.jpg',
    imageAlt: 'Modern low-floor electric city bus interior featuring a wide unobstructed central aisle and vertical stanchions.',
    imageCaption: 'Fig. 1 — Wide low-floor aisle geometry and minimal seating projections eliminate mid-cabin bottlenecks during peak crush loads.',
    keySpecs: [
      { label: 'Target Dwell Time', value: '12–18 s', context: 'Major urban stop' },
      { label: 'All-Door Gain', value: '−38%', context: 'Boarding time vs. front-only' },
      { label: 'Peak Capacity Gain', value: '+14–18%', context: 'Longitudinal fold seating' },
      { label: 'Typical Retro Cost', value: '$1.8k–$6k', context: 'Per vehicle interior tweak' },
    ],
    leadParagraph:
      'Severe bus overcrowding is rarely caused by average route demand alone; it is amplified by headways collapsing into synchronized waves. Once a single bus experiences a 20-second boarding delay, it arrives at the next stop to collect more waiting passengers, which further extends dwell time while the trailing bus runs nearly empty. That instability—compounded by narrow front-door fare collection and psychological hesitation to step past wheel wells—turns a nominal 80-passenger vehicle into an uncomfortable 105-passenger crush load concentrated inside the front third of the floorplate.',
    pullQuote: {
      text: 'Every second eliminated from curbside dwell time returns proportionally more reliability than adding peak horsepower or enlarging engine bays.',
      attribution: 'Urban Corridor Operations Principle',
    },
    simulatorTitle: 'Boarding Configuration & Dwell-Time Model',
    simulatorCaption: 'Toggle operational and interior interventions for a typical 32-boarding, 18-alighting peak stop on a 12 m low-floor bus.',
    sections: [
      {
        heading: 'Root Causes of Peak-Hour Crush & Bunching',
        paragraphs: [
          'Peak congestion inside city buses emerges where street-level traffic variability collides with rigid boarding architecture. In empirical corridor audits, passenger load variance between the front vestibule and rear deck routinely exceeds 2:1 even when rear seats sit unoccupied.',
        ],
        bullets: [
          {
            label: 'Single-Point Fare Friction',
            detail: 'Forcing all riders through a single front door with card-tap uncertainty or cash disputes lifts per-passenger boarding time from 1.2 s to 3.8–5.5 s.',
          },
          {
            label: 'The Bus Bunching Feedback Loop',
            detail: 'Traffic signal variance creates an initial gap. The leading bus picks up extra waiting riders, slowing further, while the following vehicle catches up behind it with zero spacing.',
          },
          {
            label: 'Rear-Deck Migration Resistance',
            detail: 'Raised engine-bay steps, low grab-rail reach, and inward-facing wheel-well bottlenecks create perceived traps, causing riders to anchor near doors.',
          },
          {
            label: 'Front-Heavy Curbside Waiting',
            detail: 'Unmarked stop zones push waiting clusters into a tight scrum at the shelter nose rather than spreading evenly along the full 12 m or 18 m curb envelope.',
          },
        ],
      },
      {
        heading: 'Five Practical, Low-Cost Interventions',
        paragraphs: [
          'Rather than waiting years for dedicated bus rapid transit infrastructure or purchasing articulated fleet additions, agencies can capture 15–30% effective capacity immediately using coordinated curb, dispatch, and cabin adjustments.',
        ],
        orderedSteps: [
          {
            step: '01',
            title: 'All-Door Proof-of-Payment Boarding',
            detail: 'Install contactless validators at rear and center doors paired with roving fare inspection (1–2% trip coverage) rather than driver policing. Separates boarding queues into parallel streams immediately.',
            metric: '−32% to −42% dwell time',
          },
          {
            step: '02',
            title: 'Perch & Longitudinal Folding Seats Opposite Center Doors',
            detail: 'Replace 2–4 fixed double transverse seats directly inside the front and center pinch points with spring-loaded perimeter perch pads or tip-up benches. Restores 1.8–2.4 m² of fluid floor space without removing seating during off-peak hours.',
            metric: '+12 to +16 standing capacity',
          },
          {
            step: '03',
            title: 'Headway-Based Dispatch Instead of Rigid Timetables',
            detail: 'During sub-10-minute peak frequencies, shift drivers from fixed departure times to maintaining equal spacing (e.g., every 6 minutes) using simple onboard countdown prompts at timing stops.',
            metric: '−28% excess crowd variance',
          },
          {
            step: '04',
            title: 'High-Contrast Curbside Door Markers & Floor Lanes',
            detail: 'Paint aligned boarding box markings on the sidewalk pavement indicating Door 1, 2, and 3 positions with center exit corridors kept clear. Inside the bus, use subtle floor-color shifts to distinguish doorway stand-clear aprons from deep standing zones.',
            metric: '−20% alight/board conflict',
          },
          {
            step: '05',
            title: 'Rear-Deck Pull Signals & Distributed Overhead Loops',
            detail: 'Add angled mid-height vertical rails near rear seats and drop flexible grab straps at 1,850 mm height along the rear aisle so shorter riders feel braced behind the rear axle and willingly move backward.',
            metric: '+22% rear-zone utilization',
          },
        ],
        table: {
          caption: 'Table 1.1 — Comparative Cost & Dwell-Time Impact of Low-Cost Interventions',
          headers: ['Intervention', 'Unit Cost Estimate', 'Dwell Reduction', 'Implementation Window'],
          rows: [
            ['All-door contactless validators', '$3,200 / bus', '−8.4 s per stop', '2–4 months'],
            ['Tip-up perimeter seating swap', '$2,100 / bus', '−2.8 s per stop', '1 weekend / vehicle'],
            ['Headway-holding dispatch software', '$450 / bus (SaaS)', '−5.2 s variance', '4–8 weeks'],
            ['Sidewalk door-zone markings', '$600 / stop', '−2.1 s per stop', '2–3 weeks'],
            ['Rear grab straps & contrast rails', '$380 / bus', '−1.4 s per stop', '1 shift / vehicle'],
          ],
        },
      },
    ],
    actionItems: [
      {
        id: 'act-01-a',
        title: 'Enable all-door boarding at top 15 peak corridors',
        detail: 'Mount secondary tap validators inside center and rear doors with proof-of-payment signage.',
        costTier: 'Moderate Retrofit',
        expectedImpact: 'Cuts peak dwell times by up to 38%',
      },
      {
        id: 'act-01-b',
        title: 'Convert center-door double seats to folding benches',
        detail: 'Clear sightlines and widen the primary passenger circulation throat opposite Door 2.',
        costTier: 'Low Cost',
        expectedImpact: '+14 standing spaces per 12 m bus',
      },
      {
        id: 'act-01-c',
        title: 'Switch high-frequency routes to headway-based holding',
        detail: 'Eliminate bunching on routes running every 10 minutes or better.',
        costTier: 'Low Cost',
        expectedImpact: 'Balanced passenger loads across successive buses',
      },
      {
        id: 'act-01-d',
        title: 'Paint curb boarding lanes aligned with vehicle doors',
        detail: 'Mark separate exit channel and boarding queues using durable thermoplastic striping.',
        costTier: 'Low Cost',
        expectedImpact: '20% faster simultaneous alighting & boarding',
      },
    ],
    standardsReferenced: ['TCQSM 3rd Ed. (TRB)', 'EN 13816 Service Quality', 'ITDP BRT Standard'],
  },
  {
    id: 'brief-02',
    number: '02',
    slug: 'hvac-air-curtain-optimization',
    category: 'bus',
    categoryLabel: 'City Bus Operations',
    role: 'Public Transit HVAC Specialist',
    title: 'HVAC & Air Curtain Optimization Under Frequent Door Cycles',
    shortTitle: 'HVAC & Air Quality',
    subtitle:
      'Preserving cabin thermal uniformity, low CO₂ levels, and battery efficiency when wide transit doors open every 45–90 seconds in extreme heat or cold.',
    readMinutes: 6,
    keySpecs: [
      { label: 'Target Cabin Temp', value: '21–24 °C', context: 'Offset ≤ 6 °C vs. extreme heat' },
      { label: 'Air Exchange Rate', value: '12–18 ACH', context: 'Fresh outdoor intake ratio' },
      { label: 'CO₂ Ceiling', value: '< 1,000 ppm', context: 'ASHRAE transit comfort target' },
      { label: 'Curtain Jet Velocity', value: '6.5–8.5 m/s', context: 'At doorway threshold' },
    ],
    leadParagraph:
      'A city bus cabin operates under one of the harshest thermodynamic loads in architecture: three 1,200 mm apertures opening to -12°C windchill or +38°C radiant asphalt every minute, wrapped in single-pane glazing and carrying up to 90 metabolic heat sources. Standard single-zone rooftop units respond too slowly, overcooling the rear deck while front-vestibule riders roast or freeze in unmixed air plumes.',
    pullQuote: {
      text: 'The most efficient BTU is the one retained inside the door threshold via laminar air separation rather than re-conditioned after exchange.',
      attribution: 'Transit Thermal Systems Engineering',
    },
    simulatorTitle: 'Door-Open Thermal Exchange & Air Curtain Model',
    simulatorCaption: 'Test how exterior weather, open door cycles, and aerodynamic air curtains alter front-to-rear cabin temperature and CO₂ concentration.',
    sections: [
      {
        heading: 'Thermodynamic Vulnerabilities in Urban Bus Cabins',
        paragraphs: [
          'Every time double doors slide open for 15 seconds with a 15°C indoor-outdoor differential, buoyancy-driven convection exchanges up to 40% of the conditioned air volume near the entrance. In electric buses, brute-force resistance heating to recover that lost energy can strip 25–35% from winter driving range.',
        ],
        bullets: [
          {
            label: 'Uncompensated Stack Effect',
            detail: 'Heated winter air escapes rapidly from the upper half of open doors while dense cold air floods the low-floor ankle zone.',
          },
          {
            label: 'Static Duct Imbalance',
            detail: 'Single rooftop evaporators deliver the highest static pressure to middle diffusers, leaving front driver windshields fogged and rear seats stagnant.',
          },
          {
            label: 'Recirculation-Driven CO₂ Spikes',
            detail: 'Locking dampers at 100% recirculation during heatwaves saves compressor watts but drives cabin CO₂ past 2,200 ppm within 12 minutes at crush load, increasing drowsiness and airborne pathogen persistence.',
          },
        ],
      },
      {
        heading: 'Systemic Optimization Architecture',
        paragraphs: [
          'Achieving uniform comfort requires pairing physical containment at doorways with demand-controlled zoning and proactive sensor loops tied directly to door-switch interlocks.',
        ],
        orderedSteps: [
          {
            step: '01',
            title: 'Door-Triggered Dual-Plane Air Curtains',
            detail: 'Mount recessed tangential-fan nozzles immediately above each doorway header discharging at 6.5–8.5 m/s angled 15° outward. Interlock activation to the door-open relay so curtains run only while leaves part, preventing energy waste while driving.',
            metric: '−55% convective air exchange',
          },
          {
            step: '02',
            title: 'Positive Slight Pressurization (+5 to +10 Pa)',
            detail: 'Set fresh-air supply blowers slightly above exhaust extraction flow when doors close so ambient dust, diesel fumes, and unconditioned drafts do not infiltrate door gaskets during highway runs.',
            metric: 'PM2.5 reduction ~35%',
          },
          {
            step: '03',
            title: 'Three-Zone Ducting with Driver-Requested Priority',
            detail: 'Split rooftop delivery plenums into Front Vestibule, Center Mid-Deck, and Rear Axle zones using motorized balancing dampers and floor-level radiant toe-kick ducts near doors.',
            metric: '≤ 1.5 °C front-to-rear delta',
          },
          {
            step: '04',
            title: 'CO₂ Demand-Controlled Ventilation & MERV-13 Filtration',
            detail: 'Modulate outdoor air dampers continuously against dual NDIR CO₂ sensors (target 800–1,000 ppm) paired with low-pressure-drop pleated MERV-13/ePM1 media plus UV-C coil hygiene.',
            metric: '−18% HVAC compressor draw',
          },
        ],
        table: {
          caption: 'Table 2.1 — Extreme-Weather HVAC Performance Comparison (18 s Door Open Cycle)',
          headers: ['Strategy', 'Vestibule Temp Drift (ΔT)', 'Peak Recovery Time', 'Energy Penalty'],
          rows: [
            ['Baseline rooftop unit (fixed recirc)', '±6.8 °C', '115 s', 'Baseline (High)'],
            ['Auto-recirc + door-cutout relay only', '±5.9 °C', '98 s', '−8% power'],
            ['Air curtain + floor toe-kick sweep', '±2.6 °C', '38 s', '−19% power'],
            ['Full 3-zone + CO₂ DCV + heat pump', '±1.4 °C', '22 s', '−27% power'],
          ],
        },
      },
    ],
    actionItems: [
      {
        id: 'act-02-a',
        title: 'Install door-interlocked tangential air curtains',
        detail: 'Target Doors 1 and 2 on fleets operating in < 0°C winter or > 33°C summer zones.',
        costTier: 'Moderate Retrofit',
        expectedImpact: 'Cuts doorway thermal loss by ~55%',
      },
      {
        id: 'act-02-b',
        title: 'Tie fresh-air intake dampers to cabin CO₂ sensors',
        detail: 'Maintain 800–1,000 ppm automatically instead of fixed manual recirculation.',
        costTier: 'Low Cost',
        expectedImpact: 'Cleaner air with 18% lower winter/summer load',
      },
      {
        id: 'act-02-c',
        title: 'Apply infrared-reflective ceramic film to side glazing',
        detail: 'Reject 45–55% solar heat gain without darkening nighttime visibility.',
        costTier: 'Low Cost',
        expectedImpact: 'Reduces cooling peak demand by ~2.5 kW per bus',
      },
    ],
    standardsReferenced: ['ASHRAE 62.1 / 170 Adapted', 'ISO 14001 Transit Fleet Spec', 'VDV 236 Bus HVAC Standard'],
  },
  {
    id: 'brief-03',
    number: '03',
    slug: 'accessibility-inclusive-layout',
    category: 'bus',
    categoryLabel: 'City Bus Operations',
    role: 'Accessibility Consultant',
    title: 'Universal Accessibility for Wheelchairs & Strollers',
    shortTitle: 'Wheelchair & Stroller Access',
    subtitle:
      'Eliminating physical turning traps, competing bay conflicts, and tactile gaps through a structured four-step low-floor bus interior redesign.',
    readMinutes: 7,
    keySpecs: [
      { label: 'Turning Circle', value: '1,500 mm', context: 'Unobstructed Ø min' },
      { label: 'Ramp Slope Max', value: '1:12 (8.3%)', context: 'Deployed to 150 mm curb' },
      { label: 'Wheelchair Bay', value: '1,300 × 750 mm', context: 'Rear-facing padded restraint' },
      { label: 'Aisle Width Min', value: '900 mm', context: 'Front door through bay' },
    ],
    leadParagraph:
      'Many buses nominally labeled "accessible" still fail real-world wheelchair users and caregivers pushing double strollers. The failure happens at transition points: a narrow pinch past the farebox, a single shared securement bay claimed by standing commuters or folded prams, manual straps that take 90 seconds to fasten under peer scrutiny, and slick floors lacking high-contrast step-edge cues.',
    pullQuote: {
      text: 'True universal transit design eliminates the social penalty of boarding by making the safest path identical to the fastest path.',
      attribution: 'Universal Mobility Design Standard',
    },
    simulatorTitle: 'Four-Step Low-Floor Interior Layout Planner',
    simulatorCaption: 'Advance sequentially from baseline layout to full universal design to inspect aisle clearance, turning radius, and separated wheelchair/stroller zones.',
    sections: [
      {
        heading: 'Most Common Barriers Inside City Buses',
        paragraphs: [
          'Field audits with mobility-aid users and parents traveling with toddlers consistently surface the same six interior pain points—most of them avoidable without altering the vehicle chassis.',
        ],
        bullets: [
          {
            label: 'Farebox & Wheel-Well Pinch Throat',
            detail: 'Clearances dropping below 800 mm between the front wheel housing and farebox pedestal force oblique maneuvering that scratches chairs and stalls boarding.',
          },
          {
            label: 'Single Contested Priority Bay',
            detail: 'Placing wheelchairs and strollers in one shared 1,300 mm zone pits two vulnerable groups against each other during school runs and commuter hours.',
          },
          {
            label: 'Forward-Facing Securement Anxiety',
            detail: 'Requiring drivers to leave their cab to attach complex 4-point tie-down hooks slows routes and leaves passengers feeling exposed or singling them out.',
          },
          {
            label: 'Missing Tactile & Contrast Signifiers',
            detail: 'Uniform dark-gray flooring hides 20 mm platform-edge joints and raised axle steps from low-vision riders, while request buttons mounted at 1,450 mm stay out of seated reach.',
          },
        ],
      },
      {
        heading: 'Step-by-Step Interior Layout Improvement Plan',
        paragraphs: [
          'This phased transformation converts a standard 12 m low-floor chassis into a genuinely frictionless multi-user cabin.',
        ],
        orderedSteps: [
          {
            step: 'Step 1',
            title: 'Widen Entrance Throat & Cantilever Farebox',
            detail: 'Relocate the fare validator flush against the driver bulkhead on a slim mast, maintaining a crisp ≥ 900 mm continuous clearance past the front wheel arches. Install an automated electric fold-out ramp with LED threshold edge strip (1:12 max slope with kneeling air suspension).',
            metric: '900+ mm entry throat',
          },
          {
            step: 'Step 2',
            title: 'Establish Rear-Facing Passive Wheelchair Bay',
            detail: 'Create a dedicated 1,300 × 750 mm bay directly behind the center axle with a padded vertical backrest, hinged aisle-side containment arm, and integrated one-hand lever clamp. Rear-facing orientation prevents forward ejection under emergency braking without needing four manual floor hooks.',
            metric: '12 s autonomous securement',
          },
          {
            step: 'Step 3',
            title: 'Separate Stroller & Mobility-Aid Bay Opposite Door 2',
            detail: 'Designate an independent 1,450 × 650 mm open bay on the opposite side fitted with three fold-up perch seats, horizontal leaning pads, and tether straps for strollers and rolling shopping carts. Prevents competition with powerchairs.',
            metric: '2 independent priority bays',
          },
          {
            step: 'Step 4',
            title: 'Integrate Universal Reach Controls & Visual Contrast',
            detail: 'Position illuminated tactile stop-request buttons at 900–1,100 mm height on dedicated upright rails inside both bays (blue wheelchair icon, amber visual ring). Apply matte high-contrast yellow nosings (LRV delta ≥ 30 points) on all raised deck steps and stanchions.',
            metric: 'LRV contrast ≥ 0.30',
          },
        ],
        table: {
          caption: 'Table 3.1 — Clearances & Compliance Checklist by Phase',
          headers: ['Zone Dimension', 'Typical Legacy Bus', 'Upgraded Target', 'Governing Benchmark'],
          rows: [
            ['Front door clear width', '780–820 mm', '≥ 900 mm', 'UN ECE R107 / ADA'],
            ['Turning envelope (center bay)', '1,250 mm', '1,500 mm Ø', 'ISO 23599 / EN 17210'],
            ['Dedicated stroller zone', 'Shared w/ chair', '1,450 × 650 mm', 'TfL Accessible Bus Spec'],
            ['Request button height', '1,350–1,500 mm', '900–1,100 mm', 'Universal Reach Std'],
            ['Ramp edge luminance contrast', 'Low (matte gray)', 'High-vis yellow + LED', 'LRV Δ ≥ 30%'],
          ],
        },
      },
    ],
    actionItems: [
      {
        id: 'act-03-a',
        title: 'Audit front-to-bay throat for ≥ 900 mm clearance',
        detail: 'Reposition bulky fare pedestals or stanchion bases blocking wheelchair entry arcs.',
        costTier: 'Low Cost',
        expectedImpact: 'Eliminates turning stalls at entry door',
      },
      {
        id: 'act-03-b',
        title: 'Add rear-facing backrest with aisle containment bar',
        detail: 'Enables fast, dignified wheelchair bracing under routine urban braking.',
        costTier: 'Moderate Retrofit',
        expectedImpact: 'Cuts securement dwell from ~85 s to ~15 s',
      },
      {
        id: 'act-03-c',
        title: 'Separate dedicated stroller bay opposite center door',
        detail: 'Install tip-up seats and dual pram wheel-chock guides.',
        costTier: 'Moderate Retrofit',
        expectedImpact: 'Ends wheelchair vs. stroller space conflicts',
      },
      {
        id: 'act-03-d',
        title: 'Lower stop buttons to 950 mm with tactile braille plates',
        detail: 'Ensure one-finger actuation for seated riders and caregivers.',
        costTier: 'Low Cost',
        expectedImpact: '100% seated reach compliance',
      },
    ],
    standardsReferenced: ['UN ECE Reg 107 Annex 8', 'ADA 49 CFR Part 38', 'ISO 7176 Wheelchair Envelope'],
  },
  {
    id: 'brief-04',
    number: '04',
    slug: 'acoustic-vibration-control',
    category: 'bus',
    categoryLabel: 'City Bus Operations',
    role: 'Acoustic Engineer',
    title: 'Cabin Acoustics & Vibration Mitigation: Diesel vs. Electric',
    shortTitle: 'Noise & Vibration',
    subtitle:
      'Comparing low-frequency powertrain roar against high-pitched inverter whine and road-induced structure-borne vibration, with economical retrofit fixes.',
    readMinutes: 6,
    keySpecs: [
      { label: 'Diesel Idle/Accel', value: '68 / 81 dBA', context: 'Rear cabin measured' },
      { label: 'Electric Idle/Cruise', value: '51 / 66 dBA', context: 'Without inverter damping' },
      { label: 'Target Speech Clarity', value: 'STI ≥ 0.60', context: 'Automated announcements' },
      { label: 'Tonal Peak Control', value: '−8 to −14 dB', context: 'Constrained-layer damping' },
    ],
    leadParagraph:
      'Electrifying a bus fleet does not automatically create a serene cabin. While removing the diesel engine erases 63–250 Hz combustion rumble and idle shudder, it strips away broadband acoustic masking—exposing sharp 1–6 kHz traction-inverter whine, hydraulic steering pump whirr, tire cavity resonance, and metallic body rattles that passengers previously never heard.',
    pullQuote: {
      text: 'Passengers experience annoyance less from absolute decibel energy than from pure tonal spikes sitting unprotected in the speech-frequency range.',
      attribution: 'NVH Engineering Principle',
    },
    simulatorTitle: 'Diesel vs. Electric Octave-Band Cabin Spectrum',
    simulatorCaption: 'Switch powertrain types and toggle cost-effective soundproofing and maintenance treatments to evaluate cabin dBA and Speech Transmission Index.',
    sections: [
      {
        heading: 'Comparing Noise & Vibration Sources',
        paragraphs: [
          'Effective noise, vibration, and harshness (NVH) engineering distinguishes airborne transmission (sound traveling through seals and glass) from structure-borne excitation (energy traveling directly through chassis rails into interior panels).',
        ],
        table: {
          caption: 'Table 4.1 — Dominant Interior Acoustic Signatures by Powertrain',
          headers: ['Frequency Band', 'Diesel Euro VI Bus', 'Battery Electric Bus', 'Passenger Impact'],
          rows: [
            ['31–125 Hz (Low Boom)', 'Engine firing, axle mount resonance', 'Coarse asphalt road-booming', 'Fatigue, seat vibration'],
            ['125–500 Hz (Mid Hum)', 'Exhaust tailpipe & radiator fan', 'Tire tread-block cavity noise', 'Masks voice cadence'],
            ['500–2,000 Hz (Speech)', 'Turbo whistle, door hiss', 'Air compressor & brake pump', 'Degrades PA clarity'],
            ['2,000–8,000 Hz (High)', 'Pneumatic valves, wind shear', 'Traction inverter PWM whine', 'Piercing irritation'],
          ],
        },
      },
      {
        heading: 'Cost-Effective Soundproofing & Maintenance Protocol',
        paragraphs: [
          'A quiet cabin starts with preventive mechanical tolerances before purchasing exotic composite liners. Replacing fatigued $40 rubber bushings routinely delivers larger dB improvements than covering an entire floor in foam.',
        ],
        orderedSteps: [
          {
            step: '01',
            title: 'Elastomeric Isolation Mount Inspection Cycle',
            detail: 'Inspect engine/e-motor shear mounts, HVAC compressor isolators, and air-compressor hangers every 25,000 km. Hardened rubber transfers 10× more vibrational energy straight into roof ribs.',
            metric: '−4 to −6 dBA structure-borne',
          },
          {
            step: '02',
            title: 'Constrained-Layer Damping (CLD) on Wheel Arches & Bulkheads',
            detail: 'Bond 2 mm butyl-aluminum damping sheets directly onto interior steel wheel wells, rear engine firewall, and floor step risers beneath vinyl flooring to deaden drum-head panel ringing.',
            metric: '−3.5 dBA at 100–500 Hz',
          },
          {
            step: '03',
            title: 'Dual-Lip Door Seals & Acoustic Glazing Gaskets',
            detail: 'Swap compressed single-bulb rubber strips around folding doors with silicone dual-lip perimeter seals and inspect latch tension quarterly so wind rush and street sirens stay locked outside.',
            metric: '−5 dBA roadside ingress',
          },
          {
            step: '04',
            title: 'Inverter Carrier-Frequency Shifting (Electric Fleets)',
            detail: 'Work with traction suppliers to shift pulse-width modulation (PWM) switching above 8–12 kHz or deploy spread-spectrum dithering, converting sharp whistling tones into benign faint hiss.',
            metric: '−10 dB tonal prominence',
          },
        ],
      },
    ],
    actionItems: [
      {
        id: 'act-04-a',
        title: 'Add 25,000 km elastomeric mount & rattle audit',
        detail: 'Inspect powertrain, HVAC, and compressor rubber bushings plus loose interior trim clips.',
        costTier: 'Low Cost',
        expectedImpact: 'Eliminates 4–6 dBA low-frequency cabin boom',
      },
      {
        id: 'act-04-b',
        title: 'Line wheel wells & bulkheads with butyl CLD mats',
        detail: 'Focus on high-splash panels rather than full-roof foam.',
        costTier: 'Low Cost',
        expectedImpact: 'Damps road spray and tire cavity resonance',
      },
      {
        id: 'act-04-c',
        title: 'Replace worn door gaskets with dual-lip EPDM seals',
        detail: 'Restores air-tight perimeter compression against street noise.',
        costTier: 'Low Cost',
        expectedImpact: '−5 dBA at arterial speeds',
      },
      {
        id: 'act-04-d',
        title: 'Request EV inverter spread-spectrum PWM tuning',
        detail: 'Software parameter update softens high-pitched motor whine.',
        costTier: 'Moderate Retrofit',
        expectedImpact: 'Substantially lower perceived ear fatigue',
      },
    ],
    standardsReferenced: ['ISO 5128 Interior Vehicle Noise', 'ISO 3382 Speech Clarity (STI)', 'UNECE Reg 51'],
  },
  {
    id: 'brief-05',
    number: '05',
    slug: 'quiet-cabin-behavioral-design',
    category: 'bus',
    categoryLabel: 'City Bus Operations',
    role: 'Behavioral Psychologist & Etiquette Expert',
    title: 'Nudging Quiet Etiquette Without Passenger Conflict',
    shortTitle: 'Quiet Cabin Nudges',
    subtitle:
      'Replacing stern prohibition stickers with warm environmental cues, descriptive social-norm copy, and ambient audio strategies that lower phone and speaker noise.',
    readMinutes: 5,
    keySpecs: [
      { label: 'Signage Tone', value: 'Descriptive', context: 'vs. Injunctive prohibition' },
      { label: 'Eye-Height Zone', value: '1,550 mm', context: 'Upper glass / stanchion level' },
      { label: 'Compliance Uplift', value: '+34%', context: 'Warm micro-copy vs. "NO"' },
      { label: 'Escalation Risk', value: 'Minimal', context: 'Zero peer-policing prompt' },
    ],
    leadParagraph:
      'Bans written in aggressive crimson capital letters—"NO LOUD MUSIC. NO PHONE CALLS."—trigger psychological reactance: passengers instinctively resist being scolded by an authority while feeling emboldened to glare at or confront rule-breakers. Subtle environmental architecture solves the same acoustic nuisance far more gracefully by making lowered voices feel like the effortless, shared local norm.',
    pullQuote: {
      text: 'People imitate the room they step into. Calm lighting, crisp acoustics, and gentle wording shape etiquette more reliably than fines.',
      attribution: 'Behavioral Transit Architecture Study',
    },
    simulatorTitle: 'Environmental Cue & Copywriting Comparator',
    simulatorCaption: 'Compare legacy confrontational signage against evidence-based behavioral nudges across three high-impact cabin touchpoints.',
    sections: [
      {
        heading: 'Why Harsh Signs Backfire in Tight Spaces',
        paragraphs: [
          'In behavioral science, injunctive prohibitions signal that misbehavior is actually common ("Why else would they forbid it?"). Worse, when a transit agency demands silence inside an already rattling, fluorescent-lit metal tube, the physical environment contradicts the sign.',
        ],
        bullets: [
          {
            label: 'Injunctive Backlash',
            detail: 'Red crossed-out phone icons feel scolding and immediately heighten rider defensiveness during tired commutes.',
          },
          {
            label: 'Bystander Friction',
            detail: 'Posting fine amounts invites annoyed riders to self-deputize, escalating a minor video volume issue into a verbal altercation delaying the bus.',
          },
          {
            label: 'Sensory Mismatch',
            detail: 'Blaring automated stop ads and harsh 6000K lighting raise baseline arousal, subconsciously prompting commuters to talk louder over the cabin floor.',
          },
        ],
      },
      {
        heading: 'Three-Layer Subtle Cue Strategy',
        paragraphs: [
          'Pair warm interior styling with concise, non-judgmental copy that preserves passenger autonomy while anchoring quiet behavior as considerate solidarity.',
        ],
        table: {
          caption: 'Table 5.1 — Reframing Confrontational Signs into Behavioral Nudges',
          headers: ['Touchpoint', 'Confrontational (Avoid)', 'Subtle Cue (Recommended)', 'Psychological Mechanism'],
          rows: [
            ['Window Glass Decal', '"NO SPEAKERPHONE / $50 FINE"', '"Headphones keep this ride peaceful."', 'Autonomy-preserving social norm'],
            ['Seat-Back Card', '"SILENCE PLEASE"', '"Short, soft calls appreciated—thank you."', 'Reciprocity & micro-gratitude'],
            ['Audio Announcement', 'Loud horn + robotic warning', '2-tone marimba chime + calm voice', 'Ambient volume mirroring'],
            ['Zone Color Distinction', 'Uniform glare across cabin', 'Muted warm-matte rear "Calm Zone"', 'Spatial identity priming'],
          ],
        },
        orderedSteps: [
          {
            step: '01',
            title: 'Deploy Calming Micro-Graphics at Eye Level (1,500–1,600 mm)',
            detail: 'Use small, single-line matte window decals featuring minimal headphone silhouettes rather than red slash circles. Set copy in sentence case with soft charcoal ink on frosted film.',
          },
          {
            step: '02',
            title: 'Replace Harsh Chimes with Soft Harmonic Cues',
            detail: 'Lower PA stop-announcement output by 4 dB inside evening hours (auto-ambient AGC sensing) and precede prompts with warm low-frequency tones that subconsciously induce softer human vocal projection.',
          },
          {
            step: '03',
            title: 'Provide Tactile Phone Comfort & Micro-Feedback',
            detail: 'Ensure clean headrests and armrests reduce fidgeting; avoid shaming live screens. Add quiet-zone differentiation only on longer articulated routes or intercity feeders where riders genuinely stay > 15 minutes.',
          },
        ],
      },
    ],
    actionItems: [
      {
        id: 'act-05-a',
        title: 'Replace "NO" red-slash decals with headphone norm copy',
        detail: 'Use concise, polite sentence-case window decals at 1,550 mm eye height.',
        costTier: 'Low Cost',
        expectedImpact: '34% better voluntary volume reduction',
      },
      {
        id: 'act-05-b',
        title: 'Enable ambient-noise auto-gain control on PA announcements',
        detail: 'Prevent overly loud stops from resetting cabin voice levels upward.',
        costTier: 'Low Cost',
        expectedImpact: 'Lower baseline cabin vocal volume',
      },
      {
        id: 'act-05-c',
        title: 'Designate warm-toned rear "Calm Seating" bays',
        detail: 'Distinguish visually with subtle frosted-glass motifs and matte fabric.',
        costTier: 'Low Cost',
        expectedImpact: 'Natural self-sorting of quiet vs. social riders',
      },
    ],
    standardsReferenced: ['Behavioral Insights Team Transit Guide', 'UITP Passenger Experience Principles'],
  },
];
