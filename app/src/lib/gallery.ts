import { img } from "@/lib/content";

/**
 * Highlights from past trips, shown on /gallery. Each album is one trip.
 *
 * PLACEHOLDER PHOTOS: the album names follow the Instagram highlights, but
 * the images are stock photos. Replace them with your own before launch:
 * drop files in app/public/gallery/<album-id>/ and use paths like
 * "/gallery/lake-kivu-karongi/boat.jpg" for `src`.
 */

export interface GalleryPhoto {
  src: string;
  /** Shown under the photo in the full-screen viewer. Also used as alt text. */
  caption: string;
  /** "tall" photos take up more room in the grid. */
  shape?: "wide" | "tall";
}

export interface Album {
  /** Used in links like /gallery?album=lake-kivu-karongi and /feedback?trip=lake-kivu-karongi. */
  id: string;
  title: string;
  /** Free text, e.g. "November 2026". Optional. */
  when?: string;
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
    id: "nyungwe-national-park",
    title: "Nyungwe National Park",
    location: "Nyungwe National Park",
    photos: [
      photo("photo-1441974231531-c6227db76b6e", "Into the rainforest", "tall"),
      photo("photo-1501555088652-021faa106b9b", "Almost at the top"),
      photo("photo-1464822759023-fed622ff2c3b", "Worth every step"),
    ],
  },
  {
    id: "lake-kivu-karongi",
    title: "Lake Kivu",
    location: "Karongi",
    photos: [
      photo("photo-1470770841072-f978cf4d019e", "Our base for the weekend"),
      photo("photo-1533240332313-0db49b459ad6", "Quiet moment at the viewpoint"),
      photo("photo-1439066615861-d1af74d74000", "Still water in the morning"),
    ],
  },
  {
    id: "twin-lakes-trip",
    title: "Twin Lakes: Burera & Ruhondo",
    location: "Lakes Burera and Ruhondo, Musanze",
    photos: [
      photo("photo-1439066615861-d1af74d74000", "Calm water first thing in the morning"),
      photo("photo-1500534314209-a25ddb2bd429", "Hills layered all the way to the volcanoes", "tall"),
      photo("photo-1501785888041-af3ef285b470", "Out on the boat between the two lakes"),
      photo("photo-1469474968028-56623f02e42e", "Green hills around the shore"),
    ],
  },
  {
    id: "volcanoes-gorilla-trekking",
    title: "Gorilla Trekking",
    location: "Volcanoes National Park",
    photos: [
      photo("photo-1551632811-561732d1e306", "Setting off on the trek", "tall"),
      photo("photo-1464822759023-fed622ff2c3b", "The volcanoes up close"),
      photo("photo-1441974231531-c6227db76b6e", "Through the bamboo forest"),
    ],
  },
  {
    id: "kigali-city-tours",
    title: "Kigali City Tours",
    location: "Kigali",
    photos: [
      photo("photo-1579518874869-1ad294d2596f", "Out and about in Kigali"),
      photo("photo-1469474968028-56623f02e42e", "The city of a thousand hills"),
    ],
  },
  {
    id: "gorilla-naming-site",
    title: "Gorilla Naming Site",
    location: "Kinigi, Musanze",
    photos: [
      photo("photo-1500534314209-a25ddb2bd429", "Views toward the volcanoes", "tall"),
      photo("photo-1501555088652-021faa106b9b", "Green hills of Musanze"),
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
  /** Album id or free text, e.g. "lake-kivu-karongi". */
  trip: string;
  rating?: 1 | 2 | 3 | 4 | 5;
}

export const REVIEWS: Review[] = [];
