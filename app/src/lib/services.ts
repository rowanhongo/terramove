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
    short: "Join a hike, camping trip or lake getaway, or bring your own crew.",
    description:
      "Hikes, camping in and outside Kigali, trips to Rwanda's lakes and safari days. Join a scheduled trip and meet people on the way, or get us to plan one just for your friends, class, church or team.",
    examples: [
      "Sunrise hikes around Kigali",
      "Camping at spots in and around Kigali and across the country",
      "Lake trips: Kivu, Muhazi, Burera, Ruhondo and many more",
      "Akagera safari days",
      "Team retreats and school or club outings",
    ],
    goodFor: "Friends, students, newcomers to Rwanda, teams",
    cta: "Plan a group trip",
    image: img("photo-1501555088652-021faa106b9b", 1200, 900),
  },
  {
    id: "guides",
    title: "Certified Guides & City Tours",
    short: "An all-purpose certified guide for a few hours or your whole trip.",
    description:
      "Our guides are certified, grew up here and are all-purpose: the same guide can lead a hike, a camping trip, a lake day or a city tour. Book one for half a day or for your whole trip.",
    examples: [
      "Kigali city tours: history, markets, food and art",
      "Guides for hikes, camping, lake trips and park visits",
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
