export type MuscleGroupId =
  | "chest"
  | "biceps"
  | "triceps"
  | "back"
  | "abs"
  | "legs"
  | "cardio";

export type TrainingGoalId = "muscle_gain" | "fat_loss" | "strength";

export interface ExercisePrescription {
  name: string;
  setsReps: string;
  rest: string;
  cue: string;
}

export interface MuscleGroupData {
  id: MuscleGroupId;
  label: string;
  anatomyFocus: string;
  loadIndex: string;
  recoveryWindow: string;
  targetZones: string[];
  goals: Record<TrainingGoalId, ExercisePrescription[]>;
  coach: {
    name: string;
    title: string;
    credential: string;
    initials: string;
    accentBg: string;
  };
}

export const TRAINING_GOALS: { id: TrainingGoalId; label: string }[] = [
  { id: "muscle_gain", label: "Muscle Gain" },
  { id: "fat_loss", label: "Fat Loss" },
  { id: "strength", label: "Strength" },
];

export const HERO_CATEGORIES = [
  "Personal Training",
  "Strength",
  "Group Classes",
  "Swimming",
  "Cardio Equipment",
  "Functional Workouts",
] as const;

export const MUSCLE_GROUPS: MuscleGroupData[] = [
  {
    id: "chest",
    label: "Chest",
    anatomyFocus: "Pectoralis Major (Clavicular & Sternal) • Anterior Deltoid",
    loadIndex: "88%",
    recoveryWindow: "48 HRS",
    targetZones: [
      "Upper & mid sternal pectoral fiber hypertrophy",
      "Scapular retraction stability under heavy pressing",
      "Controlled 3-second eccentric stretch at bottom range",
    ],
    goals: {
      muscle_gain: [
        { name: "Incline Dumbbell Press", setsReps: "4 × 8–10", rest: "90s", cue: "30° bench, full stretch" },
        { name: "Flat Barbell Bench Press", setsReps: "4 × 10", rest: "90s", cue: "Controlled 2s negative" },
        { name: "Cable Chest Flyes", setsReps: "3 × 12–15", rest: "60s", cue: "Peak squeeze at midline" },
        { name: "Weighted Chest Dips", setsReps: "3 × 10–12", rest: "75s", cue: "Slight forward torso lean" },
      ],
      fat_loss: [
        { name: "Superset: Bench Press + Push-Ups", setsReps: "4 × 12 + AMRAP", rest: "45s", cue: "Zero rest transition" },
        { name: "Incline Dumbbell Tempo Press", setsReps: "3 × 15", rest: "45s", cue: "Continuous tension" },
        { name: "Battle Rope Chest Slams", setsReps: "4 × 30s", rest: "30s", cue: "High metabolic drive" },
      ],
      strength: [
        { name: "Competition Paused Bench Press", setsReps: "5 × 3–5", rest: "180s", cue: "1s pause on sternum" },
        { name: "Weighted Dip (Heavy Belt)", setsReps: "4 × 5", rest: "150s", cue: "Explosive lockout" },
        { name: "Pin Press (Mid-Range)", setsReps: "4 × 4", rest: "150s", cue: "Max bar velocity" },
        { name: "Incline Barbell Press", setsReps: "3 × 6", rest: "120s", cue: "Leg drive locked" },
      ],
    },
    coach: {
      name: "Marcus Vance",
      title: "Head of Strength Systems",
      credential: "CSCS • Ex-Olympic Lifting Coach",
      initials: "MV",
      accentBg: "from-[#FF441A] to-[#7A2B0C]",
    },
  },
  {
    id: "biceps",
    label: "Biceps",
    anatomyFocus: "Biceps Brachii (Long & Short Head) • Brachialis",
    loadIndex: "79%",
    recoveryWindow: "36 HRS",
    targetZones: [
      "Long-head peak tension in shoulder-extended curls",
      "Brachialis thickness via neutral hammer grip",
      "Strict elbow stability without lumbar swing",
    ],
    goals: {
      muscle_gain: [
        { name: "Barbell Curls (EZ / Straight)", setsReps: "4 × 8–10", rest: "75s", cue: "Elbows pinned at ribs" },
        { name: "Incline Dumbbell Curls", setsReps: "3 × 10–12", rest: "60s", cue: "45° bench stretch" },
        { name: "Hammer Rope Curls", setsReps: "3 × 12", rest: "60s", cue: "Forearm & brachialis load" },
        { name: "Preacher Curl (Slow Eccentric)", setsReps: "3 × 10–12", rest: "60s", cue: "3s lowering phase" },
      ],
      fat_loss: [
        { name: "Chin-Up + Curl Drop Set", setsReps: "4 × 8 + 12", rest: "45s", cue: "High heart-rate density" },
        { name: "Cable 21s Bicep Burn", setsReps: "3 × 21", rest: "45s", cue: "7 lower / 7 upper / 7 full" },
        { name: "Kettlebell Gorilla Rows + Curls", setsReps: "3 × 14", rest: "40s", cue: "Brace core hard" },
      ],
      strength: [
        { name: "Weighted Chin-Ups", setsReps: "5 × 5", rest: "150s", cue: "Supinated grip, chest to bar" },
        { name: "Heavy Strict Barbell Curl", setsReps: "4 × 6", rest: "120s", cue: "Back against pillar" },
        { name: "Fat-Grip Dumbbell Hammer Curl", setsReps: "4 × 6–8", rest: "90s", cue: "Crush grip tension" },
      ],
    },
    coach: {
      name: "Marcus Vance",
      title: "Head of Strength Systems",
      credential: "CSCS • Hypertrophy Specialist",
      initials: "MV",
      accentBg: "from-[#FF441A] to-[#7A2B0C]",
    },
  },
  {
    id: "triceps",
    label: "Triceps",
    anatomyFocus: "Triceps Brachii (Long, Lateral & Medial Heads)",
    loadIndex: "82%",
    recoveryWindow: "36 HRS",
    targetZones: [
      "Overhead long-head stretch under full flexion",
      "Lateral-head lockout torque on pressing movements",
      "Elbow tendon resilience through controlled extension",
    ],
    goals: {
      muscle_gain: [
        { name: "Rope Pushdowns", setsReps: "4 × 12–15", rest: "60s", cue: "Flare rope apart at bottom" },
        { name: "Overhead EZ-Bar Extension", setsReps: "3 × 10–12", rest: "75s", cue: "Deep behind-head stretch" },
        { name: "Skull Crushers (Incline Bench)", setsReps: "3 × 10", rest: "75s", cue: "Lower behind forehead" },
        { name: "Single-Arm Cable Cross Pushdown", setsReps: "3 × 12/arm", rest: "45s", cue: "Full elbow lockout" },
      ],
      fat_loss: [
        { name: "Close-Grip Push-Up + Rope Pushdown", setsReps: "4 × 15 + 15", rest: "40s", cue: "Continuous pump" },
        { name: "Bench Dip + Battle Rope Finisher", setsReps: "3 × 16 + 30s", rest: "45s", cue: "Keep shoulders packed" },
        { name: "TRX Triceps Extensions", setsReps: "3 × 15", rest: "35s", cue: "Plank body alignment" },
      ],
      strength: [
        { name: "Close-Grip Barbell Bench Press", setsReps: "5 × 5", rest: "150s", cue: "Hands shoulder-width" },
        { name: "Weighted Parallel Bar Dips", setsReps: "4 × 5–6", rest: "150s", cue: "Upright torso drive" },
        { name: "JM Press (Smith / Barbell)", setsReps: "4 × 6", rest: "120s", cue: "Controlled elbow path" },
      ],
    },
    coach: {
      name: "Elena Rostova",
      title: "Biomechanics & Pressing Lead",
      credential: "MSc Biomechanics • USAW L2",
      initials: "ER",
      accentBg: "from-[#C24512] to-[#3B1508]",
    },
  },
  {
    id: "back",
    label: "Back",
    anatomyFocus: "Latissimus Dorsi • Rhomboids • Traps • Spinal Erectors",
    loadIndex: "92%",
    recoveryWindow: "48 HRS",
    targetZones: [
      "Vertical latissimus width & scapular depression",
      "Mid-back rhomboid thickness for postural armor",
      "Posterior-chain hip hinge & grip endurance",
    ],
    goals: {
      muscle_gain: [
        { name: "Lat Pulldowns (Wide Neutral)", setsReps: "4 × 10–12", rest: "75s", cue: "Drive elbows to hips" },
        { name: "Chest-Supported T-Bar Row", setsReps: "4 × 8–10", rest: "90s", cue: "1s squeeze at top" },
        { name: "Single-Arm Dumbbell Row", setsReps: "3 × 10/side", rest: "60s", cue: "Full protraction stretch" },
        { name: "Straight-Arm Cable Pulldown", setsReps: "3 × 12–15", rest: "60s", cue: "Isolate lats, lock arms" },
      ],
      fat_loss: [
        { name: "Concept2 Row Sprint + Pull-Ups", setsReps: "4 × 250m + 8", rest: "45s", cue: "Explosive leg-back drive" },
        { name: "Renegade Dumbbell Rows", setsReps: "4 × 12/side", rest: "40s", cue: "Zero hip rotation" },
        { name: "Kettlebell Swing + Lat Pulldown", setsReps: "3 × 20 + 12", rest: "45s", cue: "Posterior conditioning" },
      ],
      strength: [
        { name: "Calibrated Barbell Deadlift", setsReps: "5 × 3–5", rest: "180s", cue: "Slack pulled, wedge hips" },
        { name: "Pendlay Barbell Rows", setsReps: "4 × 5", rest: "120s", cue: "Dead stop off floor" },
        { name: "Weighted Pull-Ups", setsReps: "4 × 5", rest: "150s", cue: "Full dead-hang start" },
        { name: "Rack Pulls (Below Knee)", setsReps: "3 × 4", rest: "150s", cue: "Upper-back overload" },
      ],
    },
    coach: {
      name: "Elena Rostova",
      title: "Biomechanics & Pull Lead",
      credential: "MSc Biomechanics • USAW L2",
      initials: "ER",
      accentBg: "from-[#C24512] to-[#3B1508]",
    },
  },
  {
    id: "abs",
    label: "Abs",
    anatomyFocus: "Rectus Abdominis • Obliques • Transverse Abdominis",
    loadIndex: "76%",
    recoveryWindow: "24 HRS",
    targetZones: [
      "Lower-ab pelvic tilt control & hip-flexor separation",
      "Anti-rotation trunk bracing under heavy load",
      "Deep diaphragmatic bracing for squat & pull safety",
    ],
    goals: {
      muscle_gain: [
        { name: "Hanging Leg Raises", setsReps: "4 × 10–12", rest: "60s", cue: "Curl pelvis toward ribs" },
        { name: "Weighted Cable Crunches", setsReps: "4 × 12–15", rest: "60s", cue: "Flex spine, keep hips still" },
        { name: "Ab-Wheel Rollouts", setsReps: "3 × 10–12", rest: "60s", cue: "Hollow-body brace" },
        { name: "Decline Russian Twist (Plate)", setsReps: "3 × 16", rest: "45s", cue: "Rotate thoracic ribcage" },
      ],
      fat_loss: [
        { name: "Hanging Knee-to-Elbow + Mountain Climbers", setsReps: "4 × 12 + 30s", rest: "30s", cue: "Fast tempo control" },
        { name: "Assault Bike Sprint + Plank Walkouts", setsReps: "4 × 20s + 10", rest: "40s", cue: "Max output intervals" },
        { name: "Hollow-Body Flutter Kicks", setsReps: "3 × 40s", rest: "30s", cue: "Lower back glued down" },
      ],
      strength: [
        { name: "Heavy Pallof Press (Cable)", setsReps: "4 × 8/side", rest: "75s", cue: "2s isometric hold" },
        { name: "Dragon Flag Negatives", setsReps: "4 × 5", rest: "90s", cue: "5-second lowering" },
        { name: "Heavy Suitcase Carry", setsReps: "4 × 30m/side", rest: "75s", cue: "Zero lateral lean" },
      ],
    },
    coach: {
      name: "Sora Takahashi",
      title: "Mobility & Core Director",
      credential: "FRCms • Thermal Protocol Lead",
      initials: "ST",
      accentBg: "from-[#7A2B0C] to-[#160E0B]",
    },
  },
  {
    id: "legs",
    label: "Legs",
    anatomyFocus: "Quadriceps • Hamstrings • Gluteus Maximus • Calves",
    loadIndex: "95%",
    recoveryWindow: "72 HRS",
    targetZones: [
      "Triple-extension power and knee-over-toe squat depth",
      "Eccentric hamstring deceleration & glute drive",
      "Force-plate balanced left-to-right limb output",
    ],
    goals: {
      muscle_gain: [
        { name: "High-Bar Barbell Squats", setsReps: "4 × 8–10", rest: "120s", cue: "Full depth, controlled drive" },
        { name: "Romanian Deadlifts (RDL)", setsReps: "4 × 8–10", rest: "90s", cue: "Hips back, hamstring stretch" },
        { name: "Bulgarian Split Squats", setsReps: "3 × 10/leg", rest: "75s", cue: "Vertical shin, deep glute" },
        { name: "Seated Leg Curl + Calf Raise", setsReps: "3 × 12 + 15", rest: "60s", cue: "Pause at full stretch" },
      ],
      fat_loss: [
        { name: "40m Heavy Turf Sled Push", setsReps: "5 × 40m", rest: "45s", cue: "Explosive stride drive" },
        { name: "Walking Dumbbell Lunges", setsReps: "4 × 24 steps", rest: "45s", cue: "Continuous rhythm" },
        { name: "Kettlebell Goblet Squat + Box Jump", setsReps: "4 × 12 + 8", rest: "50s", cue: "Soft plyo landing" },
      ],
      strength: [
        { name: "Competition Barbell Back Squat", setsReps: "5 × 3–5", rest: "180s", cue: "Brace 360°, drive traps up" },
        { name: "Pause Front Squats", setsReps: "4 × 4", rest: "150s", cue: "2s bottom pause, elbows high" },
        { name: "Barbell Hip Thrust (Heavy)", setsReps: "4 × 6", rest: "120s", cue: "2s top lockout" },
        { name: "Nordic Hamstring Lowers", setsReps: "3 × 5", rest: "120s", cue: "Slowest possible descent" },
      ],
    },
    coach: {
      name: "Devon Brooks",
      title: "Sprint & Force-Plate Director",
      credential: "EXOS XPS • Track & Field",
      initials: "DB",
      accentBg: "from-[#FF441A] to-[#C24512]",
    },
  },
  {
    id: "cardio",
    label: "Cardio",
    anatomyFocus: "VO2 Max • Lactate Threshold • Aerobic & Anaerobic Engine",
    loadIndex: "86%",
    recoveryWindow: "24 HRS",
    targetZones: [
      "Peak anaerobic sprint wattage on curved non-motorized turf",
      "Zone 4–5 VO2 max cardiac stroke volume expansion",
      "Zone 2 mitochondrial base & rapid HR recovery",
    ],
    goals: {
      muscle_gain: [
        { name: "Heavy Turf Sled Drag (Backward)", setsReps: "4 × 30m", rest: "60s", cue: "Quad pump without soreness" },
        { name: "Wattbike Low-RPM Torque Intervals", setsReps: "6 × 30s", rest: "60s", cue: "High gear leg power" },
        { name: "Incline Walk (12% Grade)", setsReps: "20 min", rest: "Steady", cue: "125–135 BPM recovery" },
      ],
      fat_loss: [
        { name: "HIIT Sprints (Woodway Curve)", setsReps: "10 × 20s", rest: "40s", cue: "95% max sprint effort" },
        { name: "SkiErg + RowErg Conditioning Ladder", setsReps: "5 × 300m", rest: "45s", cue: "Sub-1:45/500m pace" },
        { name: "25m Olympic Pool Freestyle Intervals", setsReps: "8 × 50m", rest: "30s", cue: "Underwater pace lights" },
        { name: "Sled Push + Burpee Broad Jump", setsReps: "4 × 40m", rest: "45s", cue: "Full-body metabolic burn" },
      ],
      strength: [
        { name: "Alactic Power Sprints (Curve)", setsReps: "8 × 10s", rest: "90s", cue: "100% peak wattage output" },
        { name: "Heavy Farmer Walk Conditioning", setsReps: "5 × 40m", rest: "75s", cue: "Bodyweight per hand" },
        { name: "Wattbike 4-Min VO2 Max Test", setsReps: "3 × 4 min", rest: "180s", cue: "Hold threshold watts" },
      ],
    },
    coach: {
      name: "Devon Brooks",
      title: "Conditioning & Speed Lead",
      credential: "EXOS XPS • Metabolic Conditioning",
      initials: "DB",
      accentBg: "from-[#FF441A] to-[#C24512]",
    },
  },
];

export interface FloorZone {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  area: string;
  temperature: string;
  capacity: string;
  highlights: string[];
}

export const FLOOR_ZONES: FloorZone[] = [
  {
    id: "powerlifting-turf",
    name: "Powerlifting Turf",
    subtitle: "ZONE 01 • FORCE PRODUCTION",
    description:
      "12 calibrated Eleiko competition racks, dual Hawkin Dynamics force-plate platforms, competition kettlebells, and a 40-meter shock-absorbent sprint turf.",
    area: "6,200 SQ FT",
    temperature: "19.5°C",
    capacity: "24 ATHLETES",
    highlights: ["Eleiko IPF Calibrated", "Dual Force Plates", "40m Sled Lanes"],
  },
  {
    id: "cardio-deck",
    name: "Cardio Deck",
    subtitle: "ZONE 02 • METABOLIC ENGINE",
    description:
      "Curved non-motorized Woodway Curve treadmills, Concept2 SkiErgs and RowErgs, Wattbike Pro ergometers, and real-time VO2 & heart-rate telemetry boards.",
    area: "4,100 SQ FT",
    temperature: "18.0°C",
    capacity: "32 ATHLETES",
    highlights: ["Woodway Curve", "Wattbike Telemetry", "Live HR Wall"],
  },
  {
    id: "olympic-pool",
    name: "Olympic Pool",
    subtitle: "ZONE 03 • AQUATIC CONDITIONING",
    description:
      "25-meter 6-lane UV-ozone purified lap pool with underwater LED pace strips, starting blocks, and dedicated hydro-recovery resistance jets.",
    area: "4,500 SQ FT",
    temperature: "26.5°C",
    capacity: "18 ATHLETES",
    highlights: ["UV-Ozone Filtered", "Underwater Pacers", "Hydro Jets"],
  },
  {
    id: "recovery-sauna",
    name: "Recovery & Sauna",
    subtitle: "ZONE 04 • THERMAL & NEUROMUSCULAR RESET",
    description:
      "90°C Finnish cedar dry sauna, dual 4°C cold plunge tubs with continuous chiller filtration, Normatec compression pods, and red-light photobiomodulation.",
    area: "3,200 SQ FT",
    temperature: "90°C / 4°C",
    capacity: "14 ATHLETES",
    highlights: ["90°C Dry Sauna", "4°C Cold Plunge", "Red-Light Suite"],
  },
];

export type DayOfWeek = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
export type IntensityFilter = "All" | "Strength" | "HIIT" | "Recovery";

export interface ClassSession {
  id: string;
  day: DayOfWeek;
  name: string;
  time: string;
  coach: string;
  duration: string;
  intensity: "Strength" | "HIIT" | "Recovery";
  spotsLeft: number;
  zone: string;
}

export const DAYS_OF_WEEK: DayOfWeek[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const INTENSITY_FILTERS: IntensityFilter[] = ["All", "Strength", "HIIT", "Recovery"];

export const CLASS_TIMETABLE: ClassSession[] = [
  { id: "mon-1", day: "Mon", name: "Hypertrophy Bench Lab", time: "06:30", coach: "Marcus Vance", duration: "50 min", intensity: "Strength", spotsLeft: 3, zone: "Powerlifting Turf" },
  { id: "mon-2", day: "Mon", name: "Metabolic Turf HIIT", time: "12:00", coach: "Devon Brooks", duration: "45 min", intensity: "HIIT", spotsLeft: 5, zone: "Cardio Deck" },
  { id: "mon-3", day: "Mon", name: "Explosive Upper Push", time: "17:30", coach: "Marcus Vance", duration: "45 min", intensity: "Strength", spotsLeft: 4, zone: "Powerlifting Turf" },
  { id: "mon-4", day: "Mon", name: "Contrast Sauna & Mobility", time: "19:30", coach: "Sora Takahashi", duration: "40 min", intensity: "Recovery", spotsLeft: 2, zone: "Recovery & Sauna" },

  { id: "tue-1", day: "Tue", name: "Deadlift & Posterior Lab", time: "07:00", coach: "Elena Rostova", duration: "55 min", intensity: "Strength", spotsLeft: 4, zone: "Powerlifting Turf" },
  { id: "tue-2", day: "Tue", name: "Aquatic Sprint Intervals", time: "12:30", coach: "Devon Brooks", duration: "45 min", intensity: "HIIT", spotsLeft: 6, zone: "Olympic Pool" },
  { id: "tue-3", day: "Tue", name: "Wattbike Threshold", time: "18:00", coach: "Devon Brooks", duration: "45 min", intensity: "HIIT", spotsLeft: 3, zone: "Cardio Deck" },
  { id: "tue-4", day: "Tue", name: "Kinetix Core & Breath", time: "20:00", coach: "Sora Takahashi", duration: "45 min", intensity: "Recovery", spotsLeft: 7, zone: "Recovery & Sauna" },

  { id: "wed-1", day: "Wed", name: "Olympic Squat & Power", time: "06:30", coach: "Marcus Vance", duration: "60 min", intensity: "Strength", spotsLeft: 2, zone: "Powerlifting Turf" },
  { id: "wed-2", day: "Wed", name: "Loaded Mobility Flow", time: "12:15", coach: "Sora Takahashi", duration: "50 min", intensity: "Recovery", spotsLeft: 6, zone: "Recovery & Sauna" },
  { id: "wed-3", day: "Wed", name: "Rowing Ergometer Sprint", time: "18:15", coach: "Elena Rostova", duration: "40 min", intensity: "HIIT", spotsLeft: 5, zone: "Cardio Deck" },

  { id: "thu-1", day: "Thu", name: "Weighted Pull-Up Clinic", time: "07:00", coach: "Elena Rostova", duration: "45 min", intensity: "Strength", spotsLeft: 4, zone: "Powerlifting Turf" },
  { id: "thu-2", day: "Thu", name: "Plyometric Jump Lab", time: "17:30", coach: "Devon Brooks", duration: "40 min", intensity: "HIIT", spotsLeft: 3, zone: "Powerlifting Turf" },
  { id: "thu-3", day: "Thu", name: "Thermal Contrast Reset", time: "19:30", coach: "Sora Takahashi", duration: "45 min", intensity: "Recovery", spotsLeft: 5, zone: "Recovery & Sauna" },

  { id: "fri-1", day: "Fri", name: "Full-Chain Barbell Complex", time: "06:30", coach: "Marcus Vance", duration: "55 min", intensity: "Strength", spotsLeft: 3, zone: "Powerlifting Turf" },
  { id: "fri-2", day: "Fri", name: "Velocity Sled Turf", time: "12:30", coach: "Devon Brooks", duration: "45 min", intensity: "HIIT", spotsLeft: 2, zone: "Powerlifting Turf" },
  { id: "fri-3", day: "Fri", name: "Aquatic Endurance Swim", time: "17:30", coach: "Sora Takahashi", duration: "50 min", intensity: "Recovery", spotsLeft: 6, zone: "Olympic Pool" },

  { id: "sat-1", day: "Sat", name: "Saturday Lab Combine", time: "09:00", coach: "Marcus Vance", duration: "60 min", intensity: "Strength", spotsLeft: 4, zone: "Powerlifting Turf" },
  { id: "sat-2", day: "Sat", name: "Engine Builder 60", time: "11:00", coach: "Devon Brooks", duration: "60 min", intensity: "HIIT", spotsLeft: 5, zone: "Cardio Deck" },
  { id: "sat-3", day: "Sat", name: "Deep Tissue & Plunge", time: "14:00", coach: "Sora Takahashi", duration: "45 min", intensity: "Recovery", spotsLeft: 3, zone: "Recovery & Sauna" },

  { id: "sun-1", day: "Sun", name: "Sunday Technical Lift", time: "09:30", coach: "Elena Rostova", duration: "50 min", intensity: "Strength", spotsLeft: 5, zone: "Powerlifting Turf" },
  { id: "sun-2", day: "Sun", name: "Aquatic Recovery & Breath", time: "11:00", coach: "Sora Takahashi", duration: "45 min", intensity: "Recovery", spotsLeft: 4, zone: "Olympic Pool" },
];

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  featured?: boolean;
  features: string[];
  cta: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Foundation access for disciplined solo training.",
    monthlyPrice: 89,
    annualPrice: 71,
    features: [
      "Full Powerlifting Turf & Cardio Deck access",
      "4 guided Group Classes per month",
      "Quarterly InBody body-composition scan",
      "Digital locker & espresso recovery bar",
    ],
    cta: "Start Starter Plan",
  },
  {
    id: "pro",
    name: "Pro Performance",
    tagline: "Complete strength, pool & contrast recovery system.",
    monthlyPrice: 149,
    annualPrice: 119,
    features: [
      "Unlimited Strength, HIIT & Mobility classes",
      "25m Olympic Pool & Sauna / Cold Plunge suite",
      "Monthly force-plate & VO2 telemetry check-in",
      "2 guest passes per month included",
    ],
    cta: "Go Pro Performance",
  },
  {
    id: "vip",
    name: "Black Lab VIP",
    tagline: "Private lab coaching, telemetry & concierge access.",
    monthlyPrice: 249,
    annualPrice: 199,
    featured: true,
    features: [
      "All Pro Performance benefits + 24/7 keycard",
      "2× 1-on-1 Personal Training sessions monthly",
      "Dedicated private locker & overnight gear laundry",
      "Unlimited Normatec & Red-Light Recovery Suite",
    ],
    cta: "Claim Black Lab VIP",
  },
];

export const COACH_PROFILES = [
  {
    name: "Marcus Vance",
    role: "Head of Strength Systems",
    credentials: "CSCS • USAW L2 • 12 yrs Coaching",
    specialty: "Powerlifting, Barbell Biomechanics & Hypertrophy Periodization",
    bio: "Former national weightlifting coach overseeing KINETIX LAB's calibrated rack programming and progressive overload architecture.",
    metric: "140+ Athletes Coached",
    initials: "MV",
  },
  {
    name: "Elena Rostova",
    role: "Director of Biomechanics",
    credentials: "MSc Sports Science • Ex-Track Sprinter",
    specialty: "Posterior Chain Force, Olympic Pulling & Injury Prevention",
    bio: "Combines force-plate diagnostics with eccentric strength protocols to eliminate asymmetries and unlock peak barbell speed.",
    metric: "98.4% PR Retention",
    initials: "ER",
  },
  {
    name: "Devon Brooks",
    role: "Conditioning & Speed Lead",
    credentials: "EXOS XPS • Metabolic Conditioning",
    specialty: "Anaerobic Capacity, Sled Velocity & Hybrid Athlete Engines",
    bio: "Designs energy-system intervals across our Woodway curves, Wattbikes, and 40m sled lanes for measurable VO2 max gains.",
    metric: "+18% Avg VO2 Gain",
    initials: "DB",
  },
  {
    name: "Sora Takahashi",
    role: "Mobility & Recovery Director",
    credentials: "FRCms • Thermal Contrast Specialist",
    specialty: "End-Range Mobility, Sauna/Plunge Protocols & Breathwork",
    bio: "Leads our Recovery & Sauna suite, guiding nervous-system down-regulation and joint longevity for high-output lifters.",
    metric: "90°C / 4°C Contrast",
    initials: "ST",
  },
];

export const SERVICE_DETAILS = [
  {
    title: "Personal Training",
    tag: "1-ON-1 TELEMETRY",
    metric: "Custom 12-Week Block",
    description:
      "Biomechanical movement screen, force-plate baseline, and fully individualized strength & nutrition periodization with a senior specialist.",
    specs: ["Weekly 1-on-1 Lab Sessions", "Force-Plate Asymmetry Tracking", "Custom Macro & Recovery Plan"],
  },
  {
    title: "Strength",
    tag: "CALIBRATED IRON",
    metric: "12 Competition Racks",
    description:
      "Eleiko IPF-calibrated plates, specialty squat & deadlift bars, competition kettlebells, and progressive overload programming.",
    specs: ["Eleiko & Rogue Spec Bars", "Velocity-Based Training Sensors", "Spotting & Chalk-Friendly Floor"],
  },
  {
    title: "Group Classes",
    tag: "CAPPED AT 16 ATHLETES",
    metric: "42 Weekly Sessions",
    description:
      "Coach-led small-group blocks across Strength, Metabolic HIIT, and Mobility—engineered so form and intensity never drop.",
    specs: ["Live Heart-Rate Telemetry", "16-Athlete Cap Guarantee", "Progressive 6-Week Mesocycles"],
  },
  {
    title: "Swimming",
    tag: "25M OLYMPIC POOL",
    metric: "6 Lanes • 26.5°C",
    description:
      "Ozone-UV purified 25-meter lanes built for threshold swim intervals, low-impact aerobic conditioning, and aquatic joint decompression.",
    specs: ["Zero-Harsh-Chlorine UV System", "Underwater Pace LEDs", "Hydro-Resistance Recovery Jets"],
  },
  {
    title: "Cardio Equipment",
    tag: "METABOLIC DECK",
    metric: "Woodway + Wattbike",
    description:
      "Non-motorized sprint curves, Concept2 SkiErgs, RowErgs, and Wattbike Pros paired with automated wattage and zone tracking.",
    specs: ["Woodway Curve Treadmills", "Concept2 Ergometer Fleet", "Wattbike Power Profiling"],
  },
  {
    title: "Functional Workouts",
    tag: "40M SPRINT TURF",
    metric: "HYROX & Hybrid Ready",
    description:
      "40-meter sled push/pull lanes, battle ropes, sandbags, gymnastic rings, and plyometric blocks for real-world athletic transfer.",
    specs: ["40m Shock-Absorbent Turf", "Competition Sleds & Yokes", "Multi-Rig Calisthenics Bay"],
  },
];

export const TRANSFORMATIONS = [
  {
    id: "tr-1",
    member: "Jordan K.",
    program: "16-Week Recomposition + Strength",
    duration: "16 WEEKS",
    summary: "Dropped 8.4% body fat while adding 45 kg to his competition deadlift total through 4x weekly Strength & Contrast Recovery.",
    before: { weight: "92.0 kg", bodyFat: "21.8%", deadlift: "145 kg", vo2: "42 mL/kg" },
    after: { weight: "84.5 kg", bodyFat: "13.4%", deadlift: "190 kg", vo2: "51 mL/kg" },
    quote: "The force-plate feedback changed how I pull. Zero lower-back flare-ups and my strongest year ever.",
  },
  {
    id: "tr-2",
    member: "Maya L.",
    program: "Hybrid Engine & Aquatic Lab",
    duration: "12 WEEKS",
    summary: "Cut 10K pace by 38 sec/km and shaved 4.2 minutes off her HYROX simulation while training 2x weekly in the Olympic Pool.",
    before: { weight: "64.2 kg", bodyFat: "24.0%", squat: "72.5 kg", vo2: "45 mL/kg" },
    after: { weight: "61.8 kg", bodyFat: "17.6%", squat: "97.5 kg", vo2: "56 mL/kg" },
    quote: "Pairing sled intervals with pool recovery let me double my weekly volume without burning out.",
  },
  {
    id: "tr-3",
    member: "Rafael M.",
    program: "Black Lab VIP Lean Mass",
    duration: "20 WEEKS",
    summary: "Rebuilt shoulder stability post-ACL recovery, gained 5.1 kg lean skeletal muscle, and hit a bodyweight overhead press.",
    before: { weight: "73.0 kg", bodyFat: "16.5%", bench: "75 kg", vo2: "44 mL/kg" },
    after: { weight: "79.4 kg", bodyFat: "12.9%", bench: "110 kg", vo2: "50 mL/kg" },
    quote: "Every session feels like a pro sports lab. You walk in, your numbers are waiting, and you execute.",
  },
];

export const REVIEW_HIGHLIGHTS = [
  {
    author: "Liam Chen",
    tag: "Black Lab VIP • 14 months",
    rating: 5,
    text: "The lighting, the Eleiko racks, the 4°C cold plunge right after heavy squats—nothing in the city comes close.",
  },
  {
    author: "Nadia Al-Mansoor",
    tag: "Pro Performance • 9 months",
    rating: 5,
    text: "Classes are capped so coaches actually correct your bar path. Worth every cent.",
  },
  {
    author: "Toby Vance",
    tag: "Pro Performance • 2 years",
    rating: 5,
    text: "25m ozone pool is spotless at 6 AM. Best conditioning setup I've ever trained in.",
  },
];

export const FAQ_ITEMS = [
  {
    category: "Memberships",
    q: "What is included in each membership tier?",
    a: "Starter includes full access to our Powerlifting Turf and Cardio Deck plus 4 group classes monthly. Pro Performance unlocks unlimited classes, the 25m Olympic Pool, and the Sauna & Cold Plunge suite. Black Lab VIP adds 24/7 access, two 1-on-1 personal training sessions per month, private locker laundry, and unlimited Normatec & red-light recovery.",
  },
  {
    category: "Free Trials",
    q: "How does the Free Trial pass work?",
    a: "Click 'Free Trial' anywhere on the site to book a complimentary 1-day Lab Pass. You get full access to the training floor, one group class of your choice, an optional InBody composition scan, and the Sauna & Cold Plunge recovery suite.",
  },
  {
    category: "Personal Training",
    q: "Can I add 1-on-1 Personal Training to Starter or Pro plans?",
    a: "Yes. Any member can book 4-session, 8-session, or 12-session coaching packs with our specialists. Every PT track starts with a 45-minute force-plate and joint-mobility diagnostic.",
  },
  {
    category: "Freezing Plans",
    q: "Can I freeze or pause my membership while traveling?",
    a: "Yes—Pro Performance and Black Lab VIP members can freeze their plan for 14 to 60 days per year at zero fee via the front desk or member portal. Starter plans can freeze for a flat \$15/month hold fee.",
  },
  {
    category: "Recovery Suite",
    q: "Are there time limits or reservations for the Sauna & Cold Plunge?",
    a: "Pro Performance and Black Lab VIP members enjoy unlimited walk-in access to the 90°C Finnish sauna and 4°C cold plunges during all club hours (05:00–23:00). Normatec compression boots and red-light pods can be reserved in 20-minute slots at no extra charge.",
  },
  {
    category: "Facility",
    q: "What are KINETIX LAB's operating hours and parking options?",
    a: "We are open Monday through Sunday from 05:00 to 23:00 (24/7 biometric access for Black Lab VIP). Underground validated parking is available for 2.5 hours per visit, alongside secure indoor bike storage.",
  },
];
