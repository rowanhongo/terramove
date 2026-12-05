import { img } from "@/lib/content";

/**
 * Upcoming group trips people can reserve a spot on.
 *
 * SAMPLE DATA: replace these with the real calendar. Past trips (end date
 * before today) disappear from the site automatically, so old entries can be
 * left in place or deleted whenever.
 */

export type TripType = "hike" | "camping" | "city" | "retreat" | "day-trip";

export const TRIP_TYPE_LABEL: Record<TripType, string> = {
  hike: "Hike",
  camping: "Camping",
  city: "City tour",
  retreat: "Retreat",
  "day-trip": "Day trip",
};

export interface Trip {
  id: string;
  title: string;
  type: TripType;
  /** ISO dates, YYYY-MM-DD. `end` only for multi-day trips. */
  start: string;
  end?: string;
  location: string;
  meetingPoint: string;
  /** Price per person in Rwandan francs. */
  priceRwf: number;
  capacity: number;
  booked: number;
  level: "Easy" | "Moderate" | "Challenging";
  summary: string;
  included: string[];
  bring: string[];
  image: string;
}

export const TRIPS: Trip[] = [
  {
    id: "mount-kigali-sunrise",
    title: "Mount Kigali Sunrise Hike",
    type: "hike",
    start: "2026-12-13",
    location: "Mount Kigali, Nyarugenge",
    meetingPoint: "Kigali Convention Centre, 5:00 am",
    priceRwf: 10000,
    capacity: 25,
    booked: 17,
    level: "Easy",
    summary:
      "An early start, a steady climb and the whole city waking up below you. We finish with breakfast at the top and you're home before lunch.",
    included: ["Guide and sweeper", "Breakfast at the summit", "Group photos"],
    bring: ["Comfortable shoes", "Water", "A light jacket, it's cold at 5 am"],
    image: img("photo-1551632811-561732d1e306", 1200, 800),
  },
  {
    id: "lake-muhazi-camping-weekend",
    title: "Lake Muhazi Camping Weekend",
    type: "camping",
    start: "2026-12-19",
    end: "2026-12-20",
    location: "Lake Muhazi, Eastern Province",
    meetingPoint: "Kigali Convention Centre, 8:00 am Saturday",
    priceRwf: 65000,
    capacity: 16,
    booked: 11,
    level: "Moderate",
    summary:
      "An hour out of Kigali to the shores of Lake Muhazi: a lakeside hike, a boat ride, a night around the fire and real sleep in a proper tent.",
    included: [
      "Return transport from Kigali",
      "Boat ride on the lake",
      "Tents and sleeping mats",
      "Dinner, breakfast and lunch",
    ],
    bring: ["Sleeping bag", "Warm layer for the night", "Hiking shoes", "Headlamp"],
    image: img("photo-1504280390367-361c6d9f38f4", 1200, 800),
  },
  {
    id: "kigali-city-walk",
    title: "Kigali in a Day: Guided City Tour",
    type: "city",
    start: "2026-12-27",
    location: "Kigali",
    meetingPoint: "Kigali Genocide Memorial entrance, 9:00 am",
    priceRwf: 25000,
    capacity: 12,
    booked: 4,
    level: "Easy",
    summary:
      "The memorial, Kimironko market, a local lunch, the art galleries and Nyamirambo's evening buzz, with a certified guide who knows the stories behind each stop.",
    included: ["Certified guide", "Lunch", "Moto or car between stops"],
    bring: ["Cash for the market", "Comfortable shoes"],
    image: img("photo-1579518874869-1ad294d2596f", 1200, 800),
  },
  {
    id: "akagera-day-safari",
    title: "Akagera Day Safari",
    type: "day-trip",
    start: "2027-01-10",
    location: "Akagera National Park",
    meetingPoint: "Kigali Convention Centre, 4:30 am",
    priceRwf: 95000,
    capacity: 14,
    booked: 14,
    level: "Easy",
    summary:
      "Elephants, giraffes, hippos and, if we're lucky, lions. A long day on the savanna in a safari vehicle, back in Kigali by evening.",
    included: ["Safari vehicle and driver", "Park entry", "Packed lunch and water"],
    bring: ["Hat and sunscreen", "Binoculars if you have them"],
    image: img("photo-1516426122078-c23e76319801", 1200, 800),
  },
  {
    id: "lake-kivu-retreat",
    title: "Lake Kivu Weekend Retreat",
    type: "retreat",
    start: "2027-01-23",
    end: "2027-01-24",
    location: "Rubavu, Lake Kivu",
    meetingPoint: "Nyabugogo bus park, 7:00 am Saturday",
    priceRwf: 85000,
    capacity: 20,
    booked: 6,
    level: "Easy",
    summary:
      "Slow weekend by the lake: a boat ride to the islands, a swim, games on the beach and a shared guesthouse. Come with friends or come alone and leave with some.",
    included: ["Return transport", "One night's accommodation", "Boat trip", "Dinner and breakfast"],
    bring: ["Swimwear", "Something warm for the evening"],
    image: img("photo-1470770841072-f978cf4d019e", 1200, 800),
  },
];

const today = () => new Date().toISOString().slice(0, 10);

/** Trips that haven't finished yet, soonest first. */
export function upcomingTrips(): Trip[] {
  const now = today();
  return TRIPS.filter((t) => (t.end ?? t.start) >= now).sort((a, b) =>
    a.start.localeCompare(b.start)
  );
}

export const spotsLeft = (t: Trip) => Math.max(0, t.capacity - t.booked);

export const formatRwf = (n: number) => `RWF ${n.toLocaleString("en-US")}`;

const parse = (iso: string) => new Date(`${iso}T12:00:00`);

/** "Sat 13 Dec" or "Sat 19 – Sun 20 Dec". */
export function formatTripDates(t: Trip): string {
  const fmt = (d: Date, withMonth: boolean) =>
    d.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      ...(withMonth ? { month: "short" } : {}),
    });
  const start = parse(t.start);
  if (!t.end) return fmt(start, true);
  const end = parse(t.end);
  const sameMonth = start.getMonth() === end.getMonth();
  return `${fmt(start, !sameMonth)} – ${fmt(end, true)}`;
}

/** Big calendar-style date chip: { day: "13", month: "Dec" }. */
export function dateChip(t: Trip) {
  const d = parse(t.start);
  return {
    day: String(d.getDate()),
    month: d.toLocaleDateString("en-GB", { month: "short" }),
  };
}
