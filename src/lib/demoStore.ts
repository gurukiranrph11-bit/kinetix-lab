export type LeadStatus = "New" | "Contacted" | "Joined";

export interface TrialLead {
  id: string;
  name: string;
  phone: string;
  goal: string;
  preferred_time: string;
  status: LeadStatus;
  created_at: string;
}

export interface ClassBooking {
  id: string;
  class_id: string;
  class_name?: string;
  member_name: string;
  phone: string;
  created_at: string;
}

export const SEED_TRIAL_LEADS: TrialLead[] = [
  {
    id: "lead-seed-1",
    name: "Marcus Sterling",
    phone: "+1 555 298 4410",
    goal: "Strength & Conditioning",
    preferred_time: "Morning (06:00 – 10:00)",
    status: "New",
    created_at: "2026-12-07T14:20:00.000Z",
  },
  {
    id: "lead-seed-2",
    name: "Aria Chen",
    phone: "+1 555 814 9902",
    goal: "Fat Loss & Recomposition",
    preferred_time: "Evening (16:30 – 21:30)",
    status: "Contacted",
    created_at: "2026-12-07T11:45:00.000Z",
  },
  {
    id: "lead-seed-3",
    name: "Darius Cole",
    phone: "+1 555 603 1775",
    goal: "Black Lab VIP",
    preferred_time: "Morning (06:00 – 10:00)",
    status: "Joined",
    created_at: "2026-12-06T18:10:00.000Z",
  },
  {
    id: "lead-seed-4",
    name: "Elena Navarro",
    phone: "+1 555 449 3218",
    goal: "Swimming & Recovery",
    preferred_time: "Midday (11:00 – 15:00)",
    status: "New",
    created_at: "2026-12-06T09:30:00.000Z",
  },
];

export const SEED_CLASS_BOOKINGS: ClassBooking[] = [
  {
    id: "bk-seed-1",
    class_id: "mon-1",
    class_name: "Hypertrophy Bench Lab",
    member_name: "Liam Chen",
    phone: "+1 555 771 2345",
    created_at: "2026-12-07T13:15:00.000Z",
  },
  {
    id: "bk-seed-2",
    class_id: "mon-2",
    class_name: "Metabolic Turf HIIT",
    member_name: "Maya Lin",
    phone: "+1 555 998 1104",
    created_at: "2026-12-07T12:05:00.000Z",
  },
  {
    id: "bk-seed-3",
    class_id: "mon-4",
    class_name: "Contrast Sauna & Mobility",
    member_name: "Rafael Mora",
    phone: "+1 555 312 6789",
    created_at: "2026-12-07T10:40:00.000Z",
  },
];

// Process-level in-memory fallback for API GET/POST/PATCH when Supabase isn't configured
const globalStore = globalThis as unknown as {
  __kinetixDemoLeads?: TrialLead[];
  __kinetixDemoBookings?: ClassBooking[];
};

export function getServerDemoLeads(): TrialLead[] {
  if (!globalStore.__kinetixDemoLeads) {
    globalStore.__kinetixDemoLeads = [...SEED_TRIAL_LEADS];
  }
  return globalStore.__kinetixDemoLeads;
}

export function getServerDemoBookings(): ClassBooking[] {
  if (!globalStore.__kinetixDemoBookings) {
    globalStore.__kinetixDemoBookings = [...SEED_CLASS_BOOKINGS];
  }
  return globalStore.__kinetixDemoBookings;
}

export const WEEKLY_CHECKINS_DATA = [
  { day: "Mon", checkins: 148, revenue: 11200 },
  { day: "Tue", checkins: 162, revenue: 12450 },
  { day: "Wed", checkins: 174, revenue: 13100 },
  { day: "Thu", checkins: 156, revenue: 11900 },
  { day: "Fri", checkins: 189, revenue: 14800 },
  { day: "Sat", checkins: 204, revenue: 16400 },
  { day: "Sun", checkins: 132, revenue: 10200 },
];

export const MONTHLY_REVENUE_DATA = [
  { month: "Jul", revenue: 61400, members: 485 },
  { month: "Aug", revenue: 65900, members: 518 },
  { month: "Sep", revenue: 71200, members: 554 },
  { month: "Oct", revenue: 75800, members: 589 },
  { month: "Nov", revenue: 80400, members: 616 },
  { month: "Dec", revenue: 84920, members: 642 },
];
