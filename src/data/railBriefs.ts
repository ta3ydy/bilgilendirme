import { Brief } from '../types/monograph';

export const RAIL_BRIEFS: Brief[] = [
  {
    id: 'brief-06',
    number: '06',
    slug: 'seating-luggage-rack-architecture',
    category: 'rail',
    categoryLabel: 'Rolling Stock Design',
    role: 'Rolling Stock Interior Designer',
    title: 'Maximizing Train Luggage Capacity Without Cutting Legroom',
    shortTitle: 'Seating & Luggage Racks',
    subtitle:
      'Re-architecting overhead cantilevers, dead-zone vertical baggage towers, and under-seat cavities to fit heavy intercity suitcases within strict rail gauge envelopes.',
    readMinutes: 6,
    image: '/src/assets/images/rail_cabin_editorial_1797677784923.jpg',
    imageAlt: 'High-speed intercity train carriage with sculpted ergonomic cobalt seats, sleek cantilevered overhead luggage racks, and vertical vestibule baggage tower.',
    imageCaption: 'Fig. 2 — Continuous cantilevered overhead shelving paired with end-vestibule vertical towers keeps heavy cases out of seating aisles.',
    keySpecs: [
      { label: 'Volume per Seat', value: '95–125 L', context: 'Target intercity allowance' },
      { label: 'Overhead Depth', value: '520 mm', context: 'Cantilevered open lip' },
      { label: 'Seat Pitch Target', value: '900–960 mm', context: 'Intercity standard preserved' },
      { label: 'Aisle Blockage', value: '−70%', context: 'Vestibule stack elimination' },
    ],
    leadParagraph:
      'Travelers carrying 70-liter rolling suitcases turn crowded intercity carriages into obstacle courses whenever luggage racks are undersized or bolted out of line of sight. Passengers hoard oversized bags between their knees or wedge them across vestibule doorways rather than leaving them unsupervised behind opaque partitions—reducing both legroom and emergency egress width.',
    pullQuote: {
      text: 'Passengers only use luggage racks they can see from their seat without craning backward.',
      attribution: 'Rolling Stock Human Factors Guideline',
    },
    simulatorTitle: 'Rolling Stock Luggage & Pitch Architecture Compare',
    simulatorCaption: 'Compare total luggage volume (L), seat pitch (mm), and clear aisle width across three intercity carriage layouts.',
    sections: [
      {
        heading: 'Reclaiming Three Underutilized Structural Zones',
        paragraphs: [
          'By auditing dead air around wheel bogie transitions, window mullions, and cantilevered seat pedestals, rolling stock designers routinely unlock 35–48% extra stowage without subtracting a single seating row.',
        ],
        orderedSteps: [
          {
            step: '01',
            title: 'Glass-Bottom Cantilevered Overhead Racks',
            detail: 'Replace shallow solid metal shelves with 520 mm deep laminated-glass cantilevered racks tilted 5° inward with a subtle brushed aluminum grip rail. Glass undersides allow seated passengers to verify bags visually during stops and prevent forgotten small items.',
            metric: '+28% usable overhead volume',
          },
          {
            step: '02',
            title: 'Open-Sightline Vertical Baggage Towers (Mid-Car & Vestibule)',
            detail: 'Replace blind bulkheads near doors with 3-tier open-frame steel luggage towers sized for 750 × 520 × 320 mm checked cases. Use anti-slip silicone ribbing and integrated retractable cable-lock loops so riders relax.',
            metric: '9–12 large cases per bay',
          },
          {
            step: '03',
            title: 'Single-Leg Pedestal Under-Seat Deep Bays',
            detail: 'Mount seats exclusively on wall-side C-cantilever brackets and slim aisle-side pylons rather than boxed side frames. Opens a continuous 360 mm high × 580 mm deep under-seat void suitable for hard-shell cabin spinners and backpacks.',
            metric: '+42 L beneath every seat',
          },
          {
            step: '04',
            title: 'Back-to-Back Pyramidal Void',
            detail: 'Where airline-style seats reverse into facing clusters at car midpoints, place two seatbacks at a 20° angle creating a concealed triangular floor cavity perfect for 2–4 oversized bags directly behind the occupant’s spine.',
            metric: 'Zero legroom loss',
          },
        ],
        table: {
          caption: 'Table 6.1 — Luggage Capacity Comparison (Per 64-Seat Intercity Coach)',
          headers: ['Rack Configuration', 'Seat Pitch', 'Total Luggage Volume', 'Liters / Passenger', 'Visibility Rating'],
          rows: [
            ['Legacy shallow rack + boxed feet', '860 mm', '3,710 L', '58 L', 'Low (Opaque)'],
            ['Cantilever glass + mid-car tower', '910 mm', '6,240 L', '97 L', 'High (Direct sight)'],
            ['Full hybrid (under-seat + pyramid)', '920 mm', '7,880 L', '123 L', 'High + lock loop'],
          ],
        },
      },
    ],
    actionItems: [
      {
        id: 'act-06-a',
        title: 'Specify laminated-glass overhead racks (≥ 520 mm depth)',
        detail: 'Tilt 5° inward with anti-roll front lip and underside inspection visibility.',
        costTier: 'Capital Spec',
        expectedImpact: '+28% cabin overhead capacity',
      },
      {
        id: 'act-06-b',
        title: 'Use wall-cantilever C-brackets to clear floor space',
        detail: 'Eliminate twin leg pedestals under every seating pair.',
        costTier: 'Capital Spec',
        expectedImpact: '+42 L accessible spinner space per seat',
      },
      {
        id: 'act-06-c',
        title: 'Retrofit open-sightline steel towers at vestibules',
        detail: 'Include anti-slip ribs, weight markings, and passive bag-lock loops.',
        costTier: 'Moderate Retrofit',
        expectedImpact: 'Clears 70% of aisle-blocking suitcases',
      },
    ],
    standardsReferenced: ['EN 45545 Fire Safety', 'TSI PRM Accessibility', 'UIC 567 Coach Dimensions'],
  },
  {
    id: 'brief-07',
    number: '07',
    slug: 'high-speed-rail-connectivity',
    category: 'rail',
    categoryLabel: 'Telecommunications & Rail',
    role: 'Telecommunications Engineer',
    title: 'Solving High-Speed Rail Connectivity & Signal Dropouts',
    shortTitle: 'HSR Wi-Fi & Handover',
    subtitle:
      'Overcoming Faraday-cage carriages, tunnel dead zones, and 300 km/h Doppler cell handovers using laser-etched glazing, leaky feeders, and multi-carrier bonding.',
    readMinutes: 7,
    keySpecs: [
      { label: 'Metal Glass Loss', value: '20–35 dB', context: 'Infrared-coated carriage attenuation' },
      { label: 'Cell Handover Rate', value: 'Every 18–25 s', context: 'At 300 km/h vs. 2 km macro cell' },
      { label: 'Doppler Shift', value: '±970 Hz', context: 'At 3.5 GHz n78 5G band' },
      { label: 'Bonded Bandwidth', value: '300–600 Mbps', context: 'Aggregate train backhaul target' },
    ],
    leadParagraph:
      'Passengers blame "bad train Wi-Fi" when video calls freeze outside cities, yet the breakdown is governed by hard physics. A pressurized steel-or-aluminum coach wrapped in metallic infrared window film behaves as a rolling Faraday cage absorbing up to 99% of cellular RF energy before it touches a handset. At 300 km/h, towers flash past every 20 seconds, triggering packet losses, tunnel silences, and severe Doppler frequency shift.',
    pullQuote: {
      text: 'Reliable rail broadband treats the carriage shell not as a window for smartphones, but as a shielded access point bridged through roof-mounted backhaul.',
      attribution: 'High-Speed Rail RF Architecture',
    },
    simulatorTitle: 'High-Speed Rail RF Link & Handover Simulator',
    simulatorCaption: 'Adjust train speed and track environment, then enable modern mitigation layers to inspect signal attenuation, handover frequency, and effective throughput.',
    sections: [
      {
        heading: 'Three Physical Bottlenecks Behind Lost Signal',
        paragraphs: [
          'Understanding why consumer smartphones fail directly on rail routes separates marketing promises from real RF architecture.',
        ],
        bullets: [
          {
            label: 'Faraday Cage Attenuation (20–35 dB)',
            detail: 'Aluminum carbodies plus thin vapor-deposited silver/indium low-E coatings bounce heat outward—and inadvertently block 4G/5G radio waves by 100× to 3,000×.',
          },
          {
            label: 'Rapid Cell Handover & Doppler Distortion',
            detail: 'At 300 km/h (83 m/s), a train crosses a 1.8 km macro cell in 21 seconds. Handshakes lag, and Doppler shift spreads carrier sub-bands, destabilizing OFDM decoding.',
          },
          {
            label: 'Tunnel Concrete Shadowing',
            detail: 'Deep granite/concrete bores cut outdoor line-of-sight abruptly to zero within 100 meters unless radiated continuously inside the tunnel bore.',
          },
        ],
      },
      {
        heading: 'Modern Multi-Layer Technical Solution Stack',
        paragraphs: [
          'Leading European and East Asian corridors combine trackside infrastructure investments with vehicle-side bonding so individual passengers never negotiate rapid cell transitions directly.',
        ],
        orderedSteps: [
          {
            step: '01',
            title: 'Roof MIMO External Arrays + Multi-Carrier Bonding',
            detail: 'Mount low-profile shark-fin MIMO antennas on the coach roof terminating inside dual-modem gateways using 6–12 SIMs across competing carriers (plus LEO satellite fallback). Bonds streams seamlessly via Multipath TCP/SD-WAN so a single tower drop produces zero disconnect.',
            metric: '99.2% session continuity',
          },
          {
            step: '02',
            title: 'Laser-Etched RF-Transparent Window Patterns',
            detail: 'During glass manufacturing, laser-etch precision diamond mesh gaps across low-E metallic films at 1.5–4.0 GHz wavelengths. Lets passenger cellular bands pass cleanly through glass while preserving 92% of infrared heat rejection.',
            metric: '−18 dB penetration loss recovered',
          },
          {
            step: '03',
            title: 'Trackside 5G Leaky Feeder Cables Inside Tunnels',
            detail: 'Run continuous radiating coaxial ("leaky feeder") cables along tunnel walls paired with dedicated bi-directional rail repeaters extending linear RF coverage seamlessly across underground stretches.',
            metric: 'Zero tunnel blackout zones',
          },
          {
            step: '04',
            title: 'Onboard Edge Caching & Fair-Queue Traffic Shaping',
            detail: 'Cache static media, news portals, maps, and streaming catalogs locally on SSD servers inside the train while applying per-device burst shaping and Wi-Fi 6E ceiling access points (1 per 25–30 seats).',
            metric: '−45% backhaul congestion peak',
          },
        ],
        table: {
          caption: 'Table 7.1 — Connectivity Architecture Layer Comparison',
          headers: ['Technology Layer', 'Problem Solved', 'Signal Gain / Benefit', 'Typical Deployment Owner'],
          rows: [
            ['Roof MIMO + SD-WAN Multi-SIM', 'Cell dropouts & carrier gaps', 'Seamless aggregate backhaul', 'Rail Operator'],
            ['Laser-etched RF windows', 'Direct smartphone Faraday loss', '+15 to +22 dB indoor RSRP', 'Rolling Stock OEM'],
            ['Leaky feeder coaxial cable', 'Concrete tunnel blackouts', 'Continuous −65 to −75 dBm', 'Infrastructure Manager'],
            ['Trackside 300m–800m small cells', 'Capacity saturation / Doppler', 'FRMCS / 5G rail handover', 'Joint MNO + Rail'],
          ],
        },
      },
    ],
    actionItems: [
      {
        id: 'act-07-a',
        title: 'Deploy multi-carrier SD-WAN bonding on roof gateways',
        detail: 'Aggregate 4+ SIM modems across carriers with seamless packet duplication.',
        costTier: 'Moderate Retrofit',
        expectedImpact: 'Eliminates abrupt TCP session drops at handovers',
      },
      {
        id: 'act-07-b',
        title: 'Specify laser-etched RF glass in new coach tenders',
        detail: 'Ensure direct handset usability without draining thermal glass performance.',
        costTier: 'Capital Spec',
        expectedImpact: 'Recovers ~18 dB cellular penetration loss',
      },
      {
        id: 'act-07-c',
        title: 'Prioritize leaky feeder cables in tunnels > 500 m',
        detail: 'Integrate with upcoming FRMCS railway radio upgrades to share civil costs.',
        costTier: 'Capital Spec',
        expectedImpact: '100% underground continuity',
      },
    ],
    standardsReferenced: ['3GPP Rel-18 High-Speed UE', 'ETSI FRMCS', 'EN 50155 Rail Electronics'],
  },
  {
    id: 'brief-08',
    number: '08',
    slug: 'iot-smart-restroom-protocol',
    category: 'rail',
    categoryLabel: 'Sanitation & Maintenance',
    role: 'Sanitation & Maintenance Manager',
    title: 'Smart IoT Monitoring & Rapid-Cleaning Lavatory Protocol',
    shortTitle: 'IoT Rail Restrooms',
    subtitle:
      'Transforming reactive terminal scrubbing into predictive, sensor-triggered mid-route servicing to keep long-haul train restrooms odor-free and stocked.',
    readMinutes: 6,
    keySpecs: [
      { label: 'VOC Odor Trigger', value: 'NH₃ > 8 ppm', context: 'Dispatches spot clean alert' },
      { label: 'Target SLA Response', value: '≤ 12 min', context: 'On-board crew turnaround' },
      { label: 'Consumable Floor', value: '15% level', context: 'Soap, towel & tissue refill' },
      { label: 'Cleaning Time / Car', value: '3.5 min', context: 'Standardized rapid kit' },
    ],
    leadParagraph:
      'Nothing erodes long-haul rail satisfaction faster than a restroom running out of water, soap, or ventilation halfway through a six-hour journey. Traditional paper checklists pinned behind doors track when someone last signed a sheet—not whether 40 passengers just used Coach 4 or a vacuum flush valve stuck open ten minutes ago.',
    pullQuote: {
      text: 'Sanitation failures rarely happen from neglect; they happen because crews lack real-time visibility into which single coach needs attention next.',
      attribution: 'Long-Haul Fleet Reliability Practice',
    },
    simulatorTitle: 'Instrumented Rail Lavatory & Protocol Console',
    simulatorCaption: 'Select operational scenarios to simulate IoT sensor readings and inspect the exact automated crew dispatch workflow and SLA.',
    sections: [
      {
        heading: 'Minimalist Non-Intrusive Sensor Architecture',
        paragraphs: [
          'Passenger trust prohibits optical cameras anywhere inside lavatories. Modern monitoring relies purely on anonymous environmental, acoustic, and level transducers wired into the train’s onboard telemetry bus (MQTT over Ethernet).',
        ],
        table: {
          caption: 'Table 8.1 — Rail Lavatory IoT Sensor Suite & Alert Thresholds',
          headers: ['Sensor Type', 'Parameter Monitored', 'Alert Threshold', 'Primary Automated Action'],
          rows: [
            ['Electrochemical VOC', 'NH₃ & H₂S odor compounds', '> 8 ppm sustained 3m', 'Boost exhaust fan 100% + dispatch clean'],
            ['ToF Ultrasonic Level', 'Paper roll, soap, hand towels', '≤ 15% remaining', 'Bundle refill into next crew sweep'],
            ['Reed Switch + Counter', 'Door cycles since last clean', '≥ 35 cycles (or 3 hr)', 'Queue standard wipe-down task'],
            ['Vacuum Pressure / Float', 'Flush tank & fresh water tank', 'Pressure fault / < 20%', 'Flag mechanical lock + reroute riders'],
            ['Floor Moisture Tape', 'Perimeter leak/overflow detection', 'Wet continuity > 10s', 'Immediate hazard lock + safety alert'],
          ],
        },
      },
      {
        heading: 'Rapid Mid-Route Cleaning Protocol (3.5-Minute Turnaround)',
        paragraphs: [
          'Alerting crews only works if service staff carry pre-staged consumables and clear prioritization rules to restore a cabin cleanly between station stops.',
        ],
        orderedSteps: [
          {
            step: '01',
            title: 'Dynamic Queue Prioritization on Crew Handheld',
            detail: 'Instead of walking end-to-end blindly, attendants receive a single ordered list ranked by severity: Hazard/Leak → Odor Spike → Consumable Critical → Usage Cycle Due.',
          },
          {
            step: '02',
            title: 'Pre-Staged Modular Cart & Color-Coded Microfiber',
            detail: 'Use four color-coded cloths (Red = toilet bowl, Amber = floor/baseboard, Blue = sink/mirror, Green = door handle/latch) plus drop-in cartridge soap pods that swap in 8 seconds without spilling.',
          },
          {
            step: '03',
            title: 'Automated Negative-Pressure Boost & Drain Enzyme Dose',
            detail: 'When VOC exceeds 8 ppm, the ceiling extractor ramps from 35% to 100% while micro-dosing biodegradable citrus-free enzyme neutralizer into the holding trap—avoiding cloying perfume masking.',
          },
          {
            step: '04',
            title: 'NFC Tap Reset & External Status Synchronization',
            detail: 'Attendant taps their badge on the interior jamb NFC tag upon closing, resetting the cycle counter and clearing the exterior corridor LED display from "Servicing" back to "Vacant".',
          },
        ],
      },
    ],
    actionItems: [
      {
        id: 'act-08-a',
        title: 'Fit non-camera VOC, ToF level & moisture sensors',
        detail: 'Use battery-backed LoRaWAN/MQTT nodes with IP67 washdown enclosures.',
        costTier: 'Moderate Retrofit',
        expectedImpact: 'Replaces blind patrols with targeted 12-min SLAs',
      },
      {
        id: 'act-08-b',
        title: 'Standardize 3.5-minute rapid-clean color-coded kits',
        detail: 'Equip attendants with drop-in soap/tissue cartridges and enzyme sprays.',
        costTier: 'Low Cost',
        expectedImpact: '45% faster mid-route turnaround',
      },
      {
        id: 'act-08-c',
        title: 'Display live availability & maintenance flags in car ends',
        detail: 'Route riders automatically away from out-of-service coaches.',
        costTier: 'Low Cost',
        expectedImpact: 'Reduces queue frustration during peak legs',
      },
    ],
    standardsReferenced: ['EN 16286 Train Restroom Spec', 'TSI PRM Universal Lavatory', 'IP67 Washdown Rating'],
  },
  {
    id: 'brief-09',
    number: '09',
    slug: 'ergonomic-train-seat-redesign',
    category: 'rail',
    categoryLabel: 'Ergonomic Product Design',
    role: 'Ergonomic Product Designer',
    title: 'Next-Generation Long-Distance Train Seat Redesign',
    shortTitle: 'Ergonomic Seat Redesign',
    subtitle:
      'Balancing pelvic-lumbar spinal alignment, zero-intrusion privacy, front-edge power accessibility, and solid laptop-ready folding trays for 4+ hour journeys.',
    readMinutes: 6,
    image: '/src/assets/images/transit_ergonomic_detail_1797677785185.jpg',
    imageAlt: 'Macro studio photograph of a modern train passenger seat armrest showing a brushed aluminum foldable tray hinge and recessed USB-C and AC power outlet panel.',
    imageCaption: 'Fig. 3 — Armrest-mounted aluminum tray hinges and front-bezel power pods eliminate blind groping underneath seat cushions.',
    keySpecs: [
      { label: 'Lumbar Contour', value: '105–112°', context: 'Articulated pelvis-to-spine angle' },
      { label: 'Seat Width', value: '485 mm', context: 'Shoulder-to-shoulder clear min' },
      { label: 'Tray Work Surface', value: '410 × 270 mm', context: 'Fits 16" laptop + mug' },
      { label: 'Power Spec', value: '65W USB-C + AC', context: 'Recessed front-edge pod' },
    ],
    leadParagraph:
      'Long-distance rail seats routinely look sleek on showroom floors yet trigger lower-back stiffness, elbow warfare, and spilled laptops two hours into service. Designers sacrifice lumbar depth to cram extra pitch, hide power sockets blindly down at floor level between knees, and hinge tray tables straight off the flexing backrest of the stranger sitting ahead.',
    pullQuote: {
      text: 'Comfort over four hours is measured not by initial plushness, but by how naturally the seat protects posture and personal territory.',
      attribution: 'Long-Haul Industrial Ergonomics',
    },
    simulatorTitle: 'Interactive Seat Anatomy & Recline Geometry',
    simulatorCaption: 'Click engineering zones on the side-elevation diagram and drag the recline slider to verify zero-intrusion clearance and reach envelopes.',
    sections: [
      {
        heading: 'Four Structural Upgrades Over Conventional Rail Seating',
        paragraphs: [
          'This redesign prioritizes the 5th-percentile female through 95th-percentile male anthropometric envelope, maintaining full laptop usability even when the occupant ahead chooses maximum relaxation.',
        ],
        orderedSteps: [
          {
            step: '01',
            title: 'Dynamic Sliding-Cushion Lumbar Support',
            detail: 'Instead of tilting the backrest into the passenger behind, a rigid composite outer shell stays stationary while the seat pan translates forward 55 mm and dips 4° rearward—lowering the spine into a supportive 112° neutral posture with molded L3–L5 lumbar cushioning.',
            metric: 'Zero rear-neighbor intrusion',
          },
          {
            step: '02',
            title: 'Winged Acoustic Privacy Headrest & Wider Divider Arm',
            detail: 'Subtle curved ear-wings angled 18° inward cradle sleeping heads while absorbing ambient chatter. A shared 78 mm dual-tier center armrest lets two strangers rest elbows simultaneously without collision.',
            metric: '78 mm dual-lane armrest',
          },
          {
            step: '03',
            title: 'Front-Edge Illuminated AC + 65W USB-C Power Pod',
            detail: 'Move sockets from the dark floor apron to a brushed aluminum recessed bezel on the forward seat-base edge directly under the knees—angled 30° upward with subtle warm ring illumination for effortless single-hand plug-in.',
            metric: 'No floor-level blind reach',
          },
          {
            step: '04',
            title: 'Dual-Pivot Anti-Bounce Folding Tray Table',
            detail: 'Anchor trays to the fixed lower spine frame rather than the flexing headrest. Use a sliding dual-axis aluminum hinge giving a flat 410 × 270 mm matte micro-textured surface (anti-slide edge lip + silicone cup recess + recessed tablet groove) rated to 18 kg static load.',
            metric: '18 kg rigid load capacity',
          },
        ],
        table: {
          caption: 'Table 9.1 — Anthropometric Redesign Targets (5th–95th Percentile)',
          headers: ['Feature Dimension', 'Legacy Coach Seat', 'Redesigned Ergonomic Seat', 'User Outcome'],
          rows: [
            ['Recline intrusion behind', '110–140 mm', '0 mm (fixed shell)', 'Preserves laptop clearance'],
            ['Seat cushion depth / pan', '430 mm static', '460 mm (55 mm slide)', 'Even thigh pressure relief'],
            ['Power outlet location', 'Hidden base floor', 'Front-bezel @ knee height', 'One-hand plug visibility'],
            ['Tray vibration deflection', 'Flexes w/ neighbor', 'Isolated fixed-frame mount', 'Zero coffee ripples'],
            ['Cushion foam dual-density', 'Single soft PU foam', '65 kg/m³ base + 35 top', 'Prevents bottoming-out'],
          ],
        },
      },
    ],
    actionItems: [
      {
        id: 'act-09-a',
        title: 'Mandate fixed-shell sliding-pan recline in new fleets',
        detail: 'Protects working knees and tray space from aggressive reclining ahead.',
        costTier: 'Capital Spec',
        expectedImpact: 'Eliminates passenger conflict over recline',
      },
      {
        id: 'act-09-b',
        title: 'Mount recessed 65W USB-C + AC outlets at knee height',
        detail: 'Include subtle edge glow so passengers locate ports effortlessly at night.',
        costTier: 'Moderate Retrofit',
        expectedImpact: 'Full laptop charging without bending to floor',
      },
      {
        id: 'act-09-c',
        title: 'Upgrade tray tables with anti-slide lip & tablet groove',
        detail: 'Decouple hinge points from backrest cushion flex.',
        costTier: 'Moderate Retrofit',
        expectedImpact: 'Stable work surface during track switches',
      },
    ],
    standardsReferenced: ['ISO 7250 Anthropometry', 'EN 45545-2 Upholstery Fire Spec', 'EN 16585 Rail Seating'],
  },
  {
    id: 'brief-10',
    number: '10',
    slug: 'multilingual-pid-delay-ux',
    category: 'rail',
    categoryLabel: 'Information Design & UX',
    role: 'Public Transit UX Designer',
    title: 'Multilingual PID & Accessible Delay Communication Strategy',
    shortTitle: 'Multilingual PID & UX',
    subtitle:
      'Preventing missed stops and reducing traveler anxiety through calm, high-contrast passenger information displays, pictograms, and predictable delay scripting.',
    readMinutes: 5,
    keySpecs: [
      { label: 'Contrast Ratio', value: '≥ 10:1', context: 'WCAG AAA ambient target' },
      { label: 'Viewing Distance', value: '18–22 m', context: 'Carriage aisle legibility' },
      { label: 'Hold Update Cadence', value: 'Every 3–4 min', context: 'Even if reason unchanged' },
      { label: 'Screen Rotation Hold', value: '4.5 s / screen', context: 'Multilingual rotation floor' },
    ],
    leadParagraph:
      'Nothing amplifies commuter stress faster than sitting stopped inside a quiet tunnel watching a scrolling LED ticker flash indecipherable abbreviations in an unfamiliar language. Good passenger information design reduces cognitive load to zero: showing where the train is, which side doors open, exact arrival certainty, and honest delay explanations—before anxiety takes root.',
    pullQuote: {
      text: 'During an unscheduled stop, passengers can forgive a ten-minute delay far more easily than three minutes of unexplained silence.',
      attribution: 'Transit Service Recovery Research',
    },
    simulatorTitle: 'Live Passenger Information Display (PID) & Audio Script',
    simulatorCaption: 'Switch service disruption scenarios, display language modes, and accessibility settings to inspect hierarchy, color-independent icons, and paired announcements.',
    sections: [
      {
        heading: 'Visual Hierarchy & Accessible Display Principles',
        paragraphs: [
          'Replace cramped 1990s dot-matrix crawls with wide 16:4 anti-glare matte TFT displays anchored at both vestibule ends and mid-car ceilings, avoiding rapid horizontal scrolling text that dyslexic and low-vision passengers struggle to parse.',
        ],
        bullets: [
          {
            label: 'Static Primary Anchor',
            detail: 'Pin the Next Station name, ETA minutes, and bold Door Opening Side arrow permanently on the left 60% of the screen. Rotate secondary transfer/language cues only inside the right 40%.',
          },
          {
            label: 'Zero Hue-Only Alerts',
            detail: 'Never signal delays solely by changing green text to red. Pair every state with distinct geometric icons (check circle = On Time, clock triangle = Delayed, split arrows = Platform Change) and concise verbs.',
          },
          {
            label: 'Matte Anti-Glare Luminance',
            detail: 'Cap nighttime screen luminance automatically via ambient sensors (45–80 cd/m²) using deep charcoal backgrounds (#11161D) with crisp warm-white glyphs (#F5F7FA) to preserve outdoor night vision.',
          },
        ],
      },
      {
        heading: 'Delay Anxiety Audio & Multilingual Strategy',
        paragraphs: [
          'Effective voice scripting follows the "What · Why · Next Action · Next Update" cadence, eliminating bureaucratic jargon like "signal failure sector B7" in favor of actionable rider context.',
        ],
        table: {
          caption: 'Table 10.1 — Service Announcement Framework (Normal vs. Disrupted)',
          headers: ['Scenario', 'Legacy Announcement (Avoid)', 'UX-Optimized Script (Recommended)', 'Cadence'],
          rows: [
            ['Approaching Stop', 'Fast mumbled station name', '[Chime] Next: Central Station. Doors open left.', '45 s prior'],
            ['Minor Delay (+8m)', '"Delayed due to traffic"', 'Delayed 8 minutes — holding for signal. New arrival 14:22. Next update in 3 min.', 'Immediate + 3m'],
            ['Platform Change', 'Audio-only loud rush', 'Display flash banner + Transfer Track 4B via south elevator.', 'Continuous'],
            ['Unscheduled Hold', 'Silence for 6 minutes', 'Brief hold for track clearance. We will resume shortly; doors remain locked.', 'Within 90 s'],
          ],
        },
      },
    ],
    actionItems: [
      {
        id: 'act-10-a',
        title: 'Adopt static left-anchored next-stop & door-side PID layout',
        detail: 'Eliminate full-width rapid scrolling tickers across carriage screens.',
        costTier: 'Low Cost',
        expectedImpact: 'Dramatically reduces missed stops for visitors',
      },
      {
        id: 'act-10-b',
        title: 'Enforce 90-second first announcement during unscheduled holds',
        detail: 'Provide concise live voice/text updates every 3–4 minutes until moving.',
        costTier: 'Low Cost',
        expectedImpact: 'Significant drop in passenger anxiety & alarm pulls',
      },
      {
        id: 'act-10-c',
        title: 'Pair every PID status color with geometric icons & high contrast',
        detail: 'Achieve ≥ 10:1 foreground contrast with auto-dimming night theme.',
        costTier: 'Low Cost',
        expectedImpact: 'Full legibility for color-blind & low-vision riders',
      },
    ],
    standardsReferenced: ['ISO 7001 Transit Pictograms', 'WCAG 2.2 AAA Contrast', 'EN 16584-3 PRM Info'],
  },
];
