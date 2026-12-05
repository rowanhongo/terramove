import { img } from "@/lib/content";

/**
 * Highlights from past trips, shown on /gallery. Each album is one trip.
 *
 * PLACEHOLDER PHOTOS: the album names follow the Instagram highlights, but
 * the images are stock photos. Replace them with your own before launch:
 * drop files in app/public/gallery/<album-id>/ and use paths like
 * "/gallery/we-go-camping/campfire.jpg" for `src`.
 */

export interface GalleryPhoto {
  src: string;
  /** Shown under the photo in the full-screen viewer. Also used as alt text. */
  caption: string;
  /** "tall" photos take up more room in the grid. */
  shape?: "wide" | "tall";
}

export interface Album {
  /** Used in links like /gallery?album=we-go-camping and /feedback?trip=we-go-camping. */
  id: string;
  title: string;
  /** Free text, e.g. "November 2026". */
  when: string;
  location: string;
  photos: GalleryPhoto[];
}

const photo = (id: string, caption: string, shape: "wide" | "tall" = "wide"): GalleryPhoto => ({
  src: shape === "tall" ? img(id, 900, 1200) : img(id, 1200, 800),
  caption,
  shape,
});

export const ALBUMS: Album[] = [
  {
    id: "we-go-camping",
    title: "We Go Camping",
    when: "November 2026",
    location: "Lake Muhazi",
    photos: [
      photo("photo-1475483768296-6163e08872a1", "Stories around the fire on night one"),
      photo("photo-1517824806704-9040b037703b", "No city lights, just the Milky Way", "tall"),
      photo("photo-1510312305653-8ed496efae75", "Golden hour at the campsite"),
      photo("photo-1496545672447-f699b503d270", "Waking up to this"),
      photo("photo-1478131143081-80f7f84ca84d", "Lights out, tents up", "tall"),
      photo("photo-1504280390367-361c6d9f38f4", "The view from the tent door"),
    ],
  },
  {
    id: "twin-lakes-trip",
    title: "Twin Lakes: Burera & Ruhondo",
    when: "November 2026",
    location: "Lakes Burera and Ruhondo, Musanze",
    photos: [
      photo("photo-1439066615861-d1af74d74000", "Calm water first thing in the morning"),
      photo("photo-1500534314209-a25ddb2bd429", "Hills layered all the way to the volcanoes", "tall"),
      photo("photo-1501785888041-af3ef285b470", "Out on the boat between the two lakes"),
      photo("photo-1469474968028-56623f02e42e", "Green hills around the shore"),
    ],
  },
  {
    id: "src-retreat",
    title: "SRC Retreat",
    when: "October 2026",
    location: "Lake Kivu",
    photos: [
      photo("photo-1470770841072-f978cf4d019e", "Our base for the weekend"),
      photo("photo-1551632811-561732d1e306", "Morning hike before the sessions", "tall"),
      photo("photo-1469474968028-56623f02e42e", "Green hills all the way"),
      photo("photo-1533240332313-0db49b459ad6", "Quiet moment at the viewpoint"),
    ],
  },
  {
    id: "akagera-safari",
    title: "Akagera Safari Day",
    when: "November 2026",
    location: "Akagera National Park",
    photos: [
      photo("photo-1516426122078-c23e76319801", "Sunset drive on the savanna"),
      photo("photo-1534567110243-8875d64ca8ff", "Said hi to the locals", "tall"),
    ],
  },
];

export const albumById = (id: string | null) => ALBUMS.find((a) => a.id === id);

/**
 * Quotes from people who left feedback AND ticked "you can share this".
 * Copy them over from the Netlify Forms inbox (trip-feedback). The "What
 * people said" section on /gallery only appears once this has entries.
 * Only add real feedback, word for word.
 */
export interface Review {
  quote: string;
  name: string;
  /** Album id or free text, e.g. "we-go-camping". */
  trip: string;
  rating?: 1 | 2 | 3 | 4 | 5;
}

export const REVIEWS: Review[] = [];
