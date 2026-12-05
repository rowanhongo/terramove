import { img } from "@/lib/content";

/** The three things TerraMove does. Ids are used in /book?service=<id>. */
export type ServiceId = "group-trips" | "guides" | "stays";

export interface Service {
  id: ServiceId;
  title: string;
  short: string;
  description: string;
  examples: string[];
  goodFor: string;
  cta: string;
  image: string;
}

export const SERVICES: Service[] = [
  {
    id: "group-trips",
    title: "Group Trips, Hikes & Camping",
    short: "Join a hike or camping weekend, or bring your own crew.",
    description:
      "Hikes, camping weekends, lake getaways and safari days. Join a scheduled trip and meet people on the way, or get us to plan one just for your friends, class, church or team.",
    examples: [
      "Sunrise hikes around Kigali",
      "Camping weekends in Nyungwe and beyond",
      "Campsite bookings and camping gear rental",
      "Lake Kivu and Akagera trips",
      "Team retreats and school or club outings",
    ],
    goodFor: "Friends, students, newcomers to Rwanda, teams",
    cta: "Plan a group trip",
    image: img("photo-1501555088652-021faa106b9b", 1200, 900),
  },
  {
    id: "guides",
    title: "Certified Guides & City Tours",
    short: "A certified local guide for a few hours or your whole trip.",
    description:
      "Our guides are certified and grew up here. Book a half-day Kigali tour, a full-day cultural route, or a guide who travels with you for the week.",
    examples: [
      "Kigali city tours: history, markets, food and art",
      "Guides for Nyungwe, Akagera and Volcanoes visits",
      "Private tours for families and visitors",
      "Multi-day guided itineraries",
    ],
    goodFor: "Visitors, families, conference guests, first-timers",
    cta: "Book a guide",
    image: img("photo-1579518874869-1ad294d2596f", 1200, 900),
  },
  {
    id: "stays",
    title: "Stays & Logistics",
    short: "Affordable places to stay and transport, sorted for you.",
    description:
      "Tell us where you're going and your budget. We'll find a place to sleep, arrange transport and handle the bookings so you just show up.",
    examples: [
      "Affordable guesthouses, hotels and apartments",
      "Accommodation for groups, retreats and events",
      "Airport pickups and transport between towns",
      "Park permits and activity bookings",
    ],
    goodFor: "Anyone who'd rather not spend a week on logistics",
    cta: "Sort my logistics",
    image: img("photo-1470770841072-f978cf4d019e", 1200, 900),
  },
];

export const serviceById = (id: string | null) =>
  SERVICES.find((s) => s.id === id);
