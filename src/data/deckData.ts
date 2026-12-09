export type HorizonKey = "h1" | "h2" | "h3";

export interface SlidePillMeta {
  num: number;
  label: string;
}

export interface ModalEntry {
  kicker: string;
  title: string;
  context: string;
  cues: string[];
}

export interface OrgPuzzleTile {
  modalKey: string;
  tileLabel: string;
  badgeClass: string;
  iconColor: string;
  name: string;
  summary: string;
}

export const TOTAL_SLIDES = 9;

export const PARTICIPANT_ORGANIZATIONS: string[] = [
  "Forum for the Future",
  "The CentRE",
  "ICSC",
  "Oxfam Pilipinas",
  "FES Philippines",
  "BHRC",
  "Ocean Energy Pathway (OEP)",
  "Observer / Guest",
];

export const REFLECTION_CARD_KEYS = new Set<string>([
  // Slide 5 — H1 Baseline Reflection Prompts
  "s5-q1",
  "s5-q2",
  "s5-q3",
  "s5-q4",
  // Slide 7 — 7-Org 2030 Role Puzzle Tiles
  "s7-forum",
  "s7-centre",
  "s7-icsc",
  "s7-oxfam",
  "s7-fes",
  "s7-bhrc",
  "s7-oep",
]);

export const SLIDE_PILLS: SlidePillMeta[] = [
  { num: 1, label: "1. Cover" },
  { num: 2, label: "2. Check-In" },
  { num: 3, label: "3. 3H Model" },
  { num: 4, label: "4. Agenda" },
  { num: 5, label: "5. 2026 H1" },
  { num: 6, label: "6. 2030 News" },
  { num: 7, label: "7. Puzzle" },
  { num: 8, label: "8. Announce" },
  { num: 9, label: "9. Handoff" },
];

export const SLIDE_MODAL_KEYS: Record<number, string[]> = {
  1: ["s1-hub", "s1-format", "s1-tease", "s1-journey"],
  2: [],
  3: ["s3-h1", "s3-h2", "s3-h3"],
  4: ["s4-objectives", "s4-ag1", "s4-ag2", "s4-ag3", "s4-ag4", "s4-ag5", "s4-ag6"],
  5: ["s5-hub", "s5-q1", "s5-q2", "s5-q3", "s5-q4"],
  6: ["s6-hub", "s6-s1", "s6-s2", "s6-s3", "s6-s4"],
  7: [
    "s7-hub",
    "s7-forum",
    "s7-centre",
    "s7-icsc",
    "s7-oxfam",
    "s7-fes",
    "s7-bhrc",
    "s7-oep",
    "s7-spark",
  ],
  8: ["s8-hub", "s8-prep", "s8-jan", "s8-updates"],
  9: ["s9-hub", "s9-s1", "s9-s2", "s9-s3"],
};

export const REI_LOGO_DATA_URI =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 156" width="430" height="156">' +
      "<defs>" +
      '<linearGradient id="reiArc" x1="0%" y1="100%" x2="100%" y2="0%">' +
      '<stop offset="0%" stop-color="#1E64B4"/>' +
      '<stop offset="50%" stop-color="#84BD00"/>' +
      '<stop offset="100%" stop-color="#F59E0B"/>' +
      "</linearGradient>" +
      '<linearGradient id="reiHand" x1="0%" y1="50%" x2="100%" y2="50%">' +
      '<stop offset="0%" stop-color="#1E64B4"/>' +
      '<stop offset="55%" stop-color="#38A169"/>' +
      '<stop offset="100%" stop-color="#9AE600"/>' +
      "</linearGradient>" +
      "</defs>" +
      '<rect width="430" height="156" rx="14" fill="#000000"/>' +
      '<g transform="translate(18, 12)">' +
      '<path d="M 30 112 A 56 56 0 1 1 118 82" fill="none" stroke="url(#reiArc)" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M 109 73 L 118 85 L 127 72" fill="none" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M 76 15 L 43 68 L 88 68 L 54 114" fill="none" stroke="#84BD00" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M 65 44 C 77 36, 87 43, 81 55 C 71 58, 63 52, 65 44 Z" fill="#84BD00"/>' +
      '<path d="M 59 77 C 71 69, 81 76, 75 88 C 65 91, 57 85, 59 77 Z" fill="#68A614"/>' +
      '<path d="M 22 104 C 31 92, 47 93, 60 101 C 72 108, 86 105, 97 104 C 93 113, 81 119, 64 118 C 48 117, 36 112, 26 115 Z" fill="url(#reiHand)"/>' +
      "</g>" +
      '<g font-family="Barlow, Arial, sans-serif" font-weight="800">' +
      '<text x="164" y="42" font-size="31" fill="#F59E0B" letter-spacing="-0.4">Responsible</text>' +
      '<text x="164" y="74" font-size="31" fill="#F59E0B" letter-spacing="-0.4">Energy</text>' +
      '<text x="164" y="106" font-size="31" fill="#F59E0B" letter-spacing="-0.4">Initiative</text>' +
      '<text x="164" y="138" font-size="29" fill="#0B5CAD" letter-spacing="-0.3">Philippines</text>' +
      "</g>" +
      "</svg>"
  );

export const ORG_PUZZLE_TILES: OrgPuzzleTile[] = [
  {
    modalKey: "s7-forum",
    tileLabel: "Tile 01",
    badgeClass: "badge-blue",
    iconColor: "var(--blue)",
    name: "Forum for the Future",
    summary: "Initiative Lead · Systems change & futures stewardship.",
  },
  {
    modalKey: "s7-centre",
    tileLabel: "Tile 02",
    badgeClass: "badge-teal",
    iconColor: "var(--teal)",
    name: "The CentRE",
    summary: "Secretariat Co-Anchor · Community RE & DRE.",
  },
  {
    modalKey: "s7-icsc",
    tileLabel: "Tile 03",
    badgeClass: "badge-teal",
    iconColor: "var(--teal)",
    name: "ICSC",
    summary: "Grid analytics, energy policy & climate economics.",
  },
  {
    modalKey: "s7-oxfam",
    tileLabel: "Tile 04",
    badgeClass: "badge-green",
    iconColor: "#3F7A00",
    name: "Oxfam Pilipinas",
    summary: "Social justice, gender equity & living consent.",
  },
  {
    modalKey: "s7-fes",
    tileLabel: "Tile 05",
    badgeClass: "badge-ochre",
    iconColor: "var(--ochre)",
    name: "FES Philippines",
    summary: "Labor rights, decent work & social democracy.",
  },
  {
    modalKey: "s7-bhrc",
    tileLabel: "Tile 06",
    badgeClass: "badge-navy",
    iconColor: "var(--navy)",
    name: "BHRC",
    summary: "Corporate accountability & human rights benchmarks.",
  },
  {
    modalKey: "s7-oep",
    tileLabel: "Tile 07",
    badgeClass: "badge-blue",
    iconColor: "var(--blue)",
    name: "Ocean Energy Pathway",
    summary: "Marine spatial planning & offshore wind siting.",
  },
];

export const MODAL_DATA: Record<string, ModalEntry> = {
  "s1-hub": {
    kicker: "Slide 1 · Blind Cold Open",
    title: "REI PH Steering Committee Meeting",
    context:
      "This 90-minute online session sets up our 1.5-day in-person Strategy Planning Retreat in Metro Manila (Jan 26–27, 2027). We open directly with a playful interactive game so principals step out of operational habits before reviewing today's agenda.",
    cues: [
      "Welcome all 7 Steering Committee organizations online.",
      "STRICT NO-SPOILER RULE: Do not mention 'Three Horizons', 'H1/H2/H3', or 'strategic voice' yet.",
      "Confirm online audio and screen sharing are clear for all participants.",
    ],
  },
  "s1-format": {
    kicker: "Slide 1 · Online Roles",
    title: "All-Online Facilitation Team",
    context:
      "All participants join online for today's session, with clear facilitation roles across the team.",
    cues: [
      "Jonathan leads plenary facilitation and session pacing.",
      "Mia hosts online: manages chat, breakout rooms, shared workspace access, and plenary synthesis.",
      "Kristina joins online as observer and flags cross-cutting themes for closing synthesis.",
    ],
  },
  "s1-tease": {
    kicker: "Slide 1 · Cold-Open Tease",
    title: "Starting in the Deep End",
    context:
      "By launching straight into the live game before showing the agenda, everyone answers purely on instinct without overthinking.",
    cues: [
      "Deliver a 20-second verbal tease: 'Grab your devices—we're throwing you into the deep end before we even look at today's agenda!'",
      "Advance to Slide 2 and switch screen share to the live app.",
    ],
  },
  "s1-journey": {
    kicker: "Slide 1 · Two-Part Journey",
    title: "Dec 9 Online Visioning → Jan 26–27 In-Person Retreat",
    context:
      "Today is Part 1 (online): playful, non-tactical visioning. Part 2 (Jan 26–27, 2027 in-person in Metro Manila) translates today's ambition into concrete pathways, funding strategy, and governance.",
    cues: [
      "Remind participants that budgets and operational details are intentionally parked for the in-person January retreat.",
    ],
  },

  "s3-h1": {
    kicker: "Horizon 1 · Now (2024–2026)",
    title: "H1 · Voice of Stability",
    context:
      "Represents Business As Usual and the vital operational core that keeps the lights on, protects credibility, manages operational risk, and identifies Elements to Keep.",
    cues: [
      "In the DOE Hot Seat: Focused on reserve margins, grid reliability, and shielding households from bill shock.",
      "In REI PH: Protects consortium trust, rights-based rigor, and proven standards.",
    ],
  },
  "s3-h2": {
    kicker: "Horizon 2 · Near Future (2027–2028)",
    title: "H2 · Voice of Transition",
    context:
      "Represents emerging innovations, practical bridges, pilots, policy reforms, and bankable pathways between today's reality and tomorrow's vision.",
    cues: [
      "In the DOE Hot Seat: Cleared stalled contracts and built interagency mapping tools.",
      "In REI PH: Our primary focus for Jan 26–27, 2027 in-person retreat (S.A.I.L. portfolio evolution, funding, and governance).",
    ],
  },
  "s3-h3": {
    kicker: "Horizon 3 · Far Future (2030)",
    title: "H3 · Voice of Transformation",
    context:
      "Represents early Seeds of Change and regenerative 2030 paradigms beyond incrementalism.",
    cues: [
      "In the DOE Hot Seat: Challenged the 'least-cost, top-down' model and championed community co-ownership.",
      "In REI PH: Holds our 2030 North Star across parallel utility-scale safeguards and distributed RE.",
    ],
  },

  "s4-objectives": {
    kicker: "Slide 4 · Session Aims",
    title: "Objectives for Today",
    context:
      "With the Three Horizons lens unlocked, today focuses on two aims: (1) reflecting honestly on 2026 (H1), and (2) envisioning 2027 & 2030 for REI PH (H3) while staying out of tactical/budget debates.",
    cues: [
      "Confirm that H2 pathways and 2027–2028 budgets are reserved for the Jan 26–27 in-person retreat.",
    ],
  },
  "s4-ag1": {
    kicker: "Agenda Item 01 · Done ✓",
    title: "Check-In: What is your strategic voice?",
    context:
      "Completed via 'Congratulations, Secretary!' and the Three Horizons reveal.",
    cues: [
      "Mia exports the .csv from Screen 6 during the next segment to finalize cross-voice pairs.",
    ],
  },
  "s4-ag2": {
    kicker: "Agenda Item 02 · 10 Minutes",
    title: "Looking back at 2026 — H1 Baseline",
    context: "Rapid H1 Pre-Read pulse check anchored in our 2024–2026 MEL baseline.",
    cues: ["2–3 min silent scan + brief online reflections."],
  },
  "s4-ag3": {
    kicker: "Agenda Item 03 · 30 Minutes",
    title: "Imagine REI PH's future in 2030 — REI NEWS!",
    context:
      "Cross-org, cross-voice pairs draft 2030 front-page headlines and broadcast live.",
    cues: ["3m brief, 17m online breakout pair work, 10m live newsroom plenary."],
  },
  "s4-ag4": {
    kicker: "Agenda Item 04 · 30 Minutes",
    title: "Organisational impact — 7-Org Role Puzzle",
    context:
      "Each SteerComm org writes its aspirational 2030 role on its puzzle tile, then maps live collaboration links.",
    cues: ["15m org regroup + 15m plenary confirmation and link drawing."],
  },
  "s4-ag5": {
    kicker: "Agenda Item 05 · 15m (5–7m Tight Stop)",
    title: "Announcements",
    context:
      "Jan 26–27 in-person retreat logistics, pre-retreat inputs, and urgent partner updates.",
    cues: ["Trim to 5–7 minutes if needed to protect a hard 90-minute stop."],
  },
  "s4-ag6": {
    kicker: "Agenda Item 06 · 10 Minutes",
    title: "Conclusion & January Handoff",
    context:
      "Synthesize emerging H3 themes and hand off today's outputs to the in-person January retreat.",
    cues: ["Protect at least 5 minutes for a clean January handoff."],
  },

  "s5-hub": {
    kicker: "Slide 5 · Horizon 1 Baseline",
    title: "Horizon 1: Where REI PH Stands Today (2024–2026)",
    context:
      "Anchored in the H1 Pre-Read synthesizing the March 2026 Prototype Launch, June 2026 MEL Workshop, and Nov 4 Policy Meets Practice convening.",
    cues: [
      "Give participants 2–3 minutes to scan the H1 Pre-Read (link shared in chat).",
      "Harvest brief reflections aloud or in chat.",
      "MIA ACTION: Use this 10-minute window to export the .csv from Screen 6 of the quiz app and finalize balanced cross-org, cross-voice pairs for Slide 6.",
    ],
  },
  "s5-q1": {
    kicker: "H1 Prompt 01",
    title: "What has been changing about REI PH in 2026?",
    context:
      "Surface shifts in how developers, government agencies, and cohort partners now engage with REI PH.",
    cues: ["Listen for momentum shifts from concept design to real-world testing."],
  },
  "s5-q2": {
    kicker: "H1 Prompt 02",
    title: "What would you like to see more of?",
    context:
      "Identify H1 'Elements to Keep'—bright spots, neutral convening power, and rights-based rigor worth amplifying.",
    cues: ["Log these strengths for January's 'Keeping & Composting' audit."],
  },
  "s5-q3": {
    kicker: "H1 Prompt 03",
    title: "What would you like to see done differently?",
    context:
      "Name energy leaks, unsustainable 'all-hands' habits, or coordination bottlenecks honestly.",
    cues: ["Acknowledge friction without sliding into tactical problem-solving today."],
  },
  "s5-q4": {
    kicker: "H1 Prompt 04",
    title: "What are we missing?",
    context:
      "Quietly surface strategic blind spots: expanding into dual-track distributed RE (DRE), deeper government/developer coalitions, and post-2026 resource realities.",
    cues: ["Use these blind spots as creative fuel for REI NEWS! 2030."],
  },

  "s6-hub": {
    kicker: "Slide 6 · Horizon 3 Visioning",
    title: "REI NEWS! 2030 — Live Newsroom Broadcast",
    context:
      "Prompt: 'Imagine it is 2030. REI PH is choosing front-page headlines for its website telling the story of a socially just and ecologically safe energy transition in the Philippines.'",
    cues: [
      "Explicitly invite ambition across parallel utility-scale safeguards + distributed RE (DRE) tracks and deeper government/developer coalitions.",
      "Keep pairs energized and playful—save operational mechanics for January.",
    ],
  },
  "s6-s1": {
    kicker: "REI NEWS! · Timing & Pairing",
    title: "3m Brief · 17m Pairs · 10m Broadcast",
    context:
      "Pairs are matched across organizations and complementary Horizon Voices from the check-in.",
    cues: [
      "Mia sends 5-minute and 1-minute warnings in online breakouts; Jonathan guides plenary transitions.",
    ],
  },
  "s6-s2": {
    kicker: "REI NEWS! · Template",
    title: "3 Template Elements",
    context:
      "(1) News Headline (English or Tagalog), (2) What had to happen for this to be true?, (3) Sketch or describe REI PH's role in 2030.",
    cues: ["The enabling conditions in #2 become direct inputs for January's H2 pathways."],
  },
  "s6-s3": {
    kicker: "REI NEWS! · Online Broadcast",
    title: "Live News Anchors in Plenary",
    context:
      "Pairs work in online breakout rooms on the shared digital template, then share headlines in plenary.",
    cues: ["Invite pairs to deliver their headline like live news anchors (~1 min/pair)."],
  },
  "s6-s4": {
    kicker: "REI NEWS! · Guardrail",
    title: "Non-Tactical Guardrail",
    context:
      "Stay squarely in H3 ambition! Do not sort the 6 existing prototypes into horizons or debate budgets today.",
    cues: ["Remind pairs: 'Imagine the breakthrough first—we design the how in January.'"],
  },

  "s7-hub": {
    kicker: "Slide 7 · Organisational Impact",
    title: "The 7-Organization 2030 Role Puzzle",
    context:
      "Not what your org currently has capacity to do—what do you HOPE your org's role in REI PH will be in 2030? 15m org regroup + 15m live plenary collaboration link mapping.",
    cues: [
      "Organizations regroup online (using breakout rooms or co-editing their shared tile).",
      "Draw and label agreed bilateral/multi-org links live in plenary.",
    ],
  },
  "s7-forum": {
    kicker: "Puzzle Tile 01",
    title: "Forum for the Future",
    context:
      "Initiative Lead anchoring systems change, futures thinking, and coalition governance.",
    cues: ["What hoped-for role should Forum play in REI PH by 2030?"],
  },
  "s7-centre": {
    kicker: "Puzzle Tile 02",
    title: "The CentRE",
    context:
      "National Secretariat Co-Anchor advancing grassroots technical capacity and community energy transitions.",
    cues: ["What hoped-for role should The CentRE play in REI PH by 2030?"],
  },
  "s7-icsc": {
    kicker: "Puzzle Tile 03",
    title: "ICSC",
    context:
      "Institute for Climate and Sustainable Cities—anchoring grid analytics, energy policy, and climate economics.",
    cues: ["What hoped-for role should ICSC play in REI PH by 2030?"],
  },
  "s7-oxfam": {
    kicker: "Puzzle Tile 04",
    title: "Oxfam Pilipinas",
    context:
      "Anchoring human rights, gender equity, climate justice, and living consent.",
    cues: ["What hoped-for role should Oxfam Pilipinas play in REI PH by 2030?"],
  },
  "s7-fes": {
    kicker: "Puzzle Tile 05",
    title: "FES Philippines",
    context:
      "Friedrich-Ebert-Stiftung—anchoring labor rights, decent work, and social democracy.",
    cues: ["What hoped-for role should FES Philippines play in REI PH by 2030?"],
  },
  "s7-bhrc": {
    kicker: "Puzzle Tile 06",
    title: "BHRC",
    context:
      "Business and Human Rights Centre—anchoring corporate accountability and supply chain benchmarks.",
    cues: ["What hoped-for role should BHRC play in REI PH by 2030?"],
  },
  "s7-oep": {
    kicker: "Puzzle Tile 07",
    title: "Ocean Energy Pathway (OEP)",
    context:
      "Anchoring marine spatial planning, coastal safeguards, and responsible offshore wind siting.",
    cues: ["What hoped-for role should OEP play in REI PH by 2030?"],
  },
  "s7-spark": {
    kicker: "Puzzle Inspiration",
    title: "Spark Examples for Collaboration Links",
    context:
      "Concrete examples to spark ambition: 'CentRE & Oxfam lead groundbreaking research into co-ownership' or 'FES, OEP & Forum launch the first Forum on Responsible Data in the Energy Transition.'",
    cues: ["Invite participants to call out 2-way or 3-way links live on the shared board."],
  },

  "s8-hub": {
    kicker: "Slide 8 · Part 2 In-Person Retreat",
    title: "January 26–27, 2027 In-Person Strategy Retreat",
    context:
      "In-person in Metro Manila (1.5 Days): Day 1 (Jan 26, 9:00 AM–4:00 PM) and Day 2 (Jan 27, 9:00 AM–2:00 PM). Confirm attendance and organizational leads.",
    cues: [
      "Flag any scheduling conflicts early so all 7 organizations have principal representation in Metro Manila.",
    ],
  },
  "s8-prep": {
    kicker: "Slide 8 · Pre-Retreat Prep",
    title: "Pre-Retreat Inputs & Deadlines",
    context:
      "Circulation of the Dec 9 synthesis pack plus finalizing the Consolidated Hard Costs & Fundraising Tracker with the Secretariat (Jonathan & Liam).",
    cues: ["Note target dates for circulating the January pre-read pack."],
  },
  "s8-jan": {
    kicker: "Slide 8 · January Modules",
    title: "What We Tackle in January",
    context:
      "H1 Audit ('Keeping & Composting'), S.A.I.L. portfolio evolution across all 6 prototypes, 2027–2028 funding strategy, and Governance Tripwires.",
    cues: [
      "Reassure the room that every tactical question parked today has a dedicated home in January.",
    ],
  },
  "s8-updates": {
    kicker: "Slide 8 · Partner Floor",
    title: "Consortium Partner Updates",
    context:
      "Time-boxed 2–3 minute open floor for urgent 2026 year-end milestones; non-urgent items move to email/chat.",
    cues: [
      "Keep this brisk (5–7 min total for Slide 8 if running against a hard 90-minute stop).",
    ],
  },

  "s9-hub": {
    kicker: "Slide 9 · Closing Synthesis",
    title: "From H3 Ambition Today to H2 Pathways in January",
    context:
      "Today's Cabinet Voice Profile, H1 Pulse Check, 2030 Headlines, and 7-Org Role Puzzle will be synthesized into our January diagnostic pack.",
    cues: ["Play back 2–3 recurring H3 ambition themes with high energy and gratitude."],
  },
  "s9-s1": {
    kicker: "Conclusion · Voices Check",
    title: "Closing Voices Check",
    context: "Invite brief reflections aloud or in chat on any missing pieces before closing.",
    cues: ["Give participants a final 60 seconds aloud or in chat for anything missing."],
  },
  "s9-s2": {
    kicker: "Conclusion · January Preview",
    title: "S.A.I.L. Portfolio Matrix",
    context:
      "No prototypes left behind: in January we map all 6 existing prototypes to Scale, Adapt, Institutionalize, or Link.",
    cues: [
      "Reinforces that our six prototypes are an active portfolio evolving to serve our 2030 direction.",
    ],
  },
  "s9-s3": {
    kicker: "Conclusion · Next Steps",
    title: "Governance & Shared Co-Leads",
    context:
      "Turning today's aspirational 7-org puzzle into 2027 decision rights, shared fundraising co-leads (Ocean5, Darwin, BKCF, FPE/GCF), and Governance Tripwires.",
    cues: ["Thank everyone and close promptly on time."],
  },
};

export const SPEAKER_NOTES: Record<number, string> = {
  1: "<strong>Jonathan:</strong> Welcome everyone online! Give a 20-second cold-open tease: <em>'Before we even look at today's agenda, we're throwing you into the deep end—grab your devices and trust the process.'</em> (STRICT NO SPOILERS: Do not mention Three Horizons or H1/H2/H3 yet.)<br><strong>Mia:</strong> Confirm audio and screen sharing are working smoothly and welcome participants in chat.",
  2: "<strong>Facilitator Cue:</strong> Switch screen share to the live <em>Congratulations, Secretary!</em> web app (<code>/host</code>). Return to Slide 3 right after the Cabinet Scoreboard reveal.",
  3: "<strong>Jonathan:</strong> Return to this deck right after the Cabinet Scoreboard! Unpack the twist: the game just mapped everyone's natural Three Horizons voices, and emphasize the bottom guardrail: <em>Today stays in H1 and H3; H2 pathways and budgets wait for our Jan 26–27 in-person retreat in Metro Manila.</em>",
  4: "<strong>Jonathan:</strong> Briefly show our two objectives and our updated 6-item agenda—noting that Check-In is already Done ✓, and that we'll trim Announcements to 5–7 minutes if needed to protect a hard 90-minute stop.",
  5: "<strong>Jonathan:</strong> Frame 2026 explicitly as our <strong>Horizon 1 Baseline</strong>. Give 2–3 minutes to scan the H1 Pre-Read (link shared in chat), then harvest brief reflections aloud or in chat.<br><strong>Mia (CRITICAL):</strong> Use this 10-minute window to export the <code>.csv</code> from Screen 6 of the quiz app and finalize balanced cross-org, cross-voice pairs for Slide 6!",
  6: "<strong>Jonathan:</strong> Brief <em>REI NEWS! 2030</em> in 3 minutes. Launch cross-org, cross-voice pairs (17 min) to write a 2030 headline (ENG/Tagalog), enabling shifts, and REI PH's role—inviting bold ambition across utility-scale safeguards + parallel DRE and deeper coalitions.<br><strong>Mia:</strong> Open online breakout rooms, send 5m & 1m warnings, then invite pairs to share headlines like live news anchors during the 10-min plenary.",
  7: "<strong>Jonathan:</strong> Regroup by organization (15 min) to write each org's hoped-for 2030 role—ignoring current capacity/budget limits. Then spend 15 min in plenary confirming tiles and calling out bilateral/multi-org links.<br><strong>Mia:</strong> Assist organizations in online breakouts or on the shared board, and draw/label agreed collaboration links live.",
  8: "<strong>Jonathan:</strong> Confirm attendance for Part 2 in-person in Metro Manila: Jan 26 (9 AM–4 PM) and Jan 27, 2027 (9 AM–2 PM). Flag pre-retreat synthesis & Hard Costs Tracker prep, and open 2–3 minutes for urgent partner updates (non-urgent items to email/chat).",
  9: "<strong>Jonathan & Kristina:</strong> Play back 2–3 common H3 ambition themes from today's headlines and puzzle. Invite final reflections aloud or in chat on anything missing. Confirm Mia & Secretariat will package today's Voice Profile, H1 Pulse, Headlines, and Puzzle into the January Diagnostic Pack. Close on time!",
};
