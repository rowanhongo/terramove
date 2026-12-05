import { img } from "@/lib/content";

/**
 * Highlights from past trips, shown on /gallery. Each album is one trip.
 *
 * Nyungwe and Lake Kivu use real trip photos (via own()). The other albums
 * still use stock photos (via photo()). Replace them with your own before launch:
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

/** A real trip photo from app/public/gallery/<album>/<file>. */
const own = (album: string, file: string, caption: string, shape: "wide" | "tall" = "wide"): GalleryPhoto => ({
  src: `/gallery/${album}/${file}`,
  caption,
  shape,
});

export const ALBUMS: Album[] = [
  {
    id: "nyungwe-national-park",
    title: "Nyungwe National Park",
    location: "Nyungwe National Park",
    photos: [
      own("nyungwe-national-park", "06.webp", "Helmets on, ready for the canopy"),
      own("nyungwe-national-park", "04.webp", "The crew at the Uwinka visitor centre"),
      own("nyungwe-national-park", "02.webp", "Tea fields on the drive in", "tall"),
      own("nyungwe-national-park", "05.webp", "First stop selfies"),
      own("nyungwe-national-park", "03.webp", "Endless rainforest from the overlook", "tall"),
      own("nyungwe-national-park", "08.webp", "Waiting our turn on the platform", "tall"),
      own("nyungwe-national-park", "07.webp", "Harnessed up and grinning"),
      own("nyungwe-national-park", "09.webp", "Above the treetops", "tall"),
      own("nyungwe-national-park", "10.webp", "And off we go", "tall"),
      own("nyungwe-national-park", "11.webp", "Deep green in every direction", "tall"),
      own("nyungwe-national-park", "12.webp", "The waterfall at the end of the trail", "tall"),
      own("nyungwe-national-park", "01.webp", "Our ride for the weekend", "tall"),
    ],
  },
  {
    id: "lake-kivu-karongi",
    title: "Lake Kivu",
    location: "Karongi",
    photos: [
      own("lake-kivu-karongi", "02.webp", "The whole group at the viewpoint"),
      own("lake-kivu-karongi", "01.webp", "Out on the lake", "tall"),
      own("lake-kivu-karongi", "04.webp", "Boats lined up and waiting"),
      own("lake-kivu-karongi", "03.webp", "The hills on the road to Karongi", "tall"),
      own("lake-kivu-karongi", "05.webp", "Life jackets on, island-bound"),
      own("lake-kivu-karongi", "06.webp", "Roadside stop, big smiles", "tall"),
      own("lake-kivu-karongi", "08.webp", "Front seat on the water", "tall"),
      own("lake-kivu-karongi", "07.webp", "Bike ride along the lakeside road", "tall"),
      own("lake-kivu-karongi", "10.webp", "Swimmers out by the islands", "tall"),
      own("lake-kivu-karongi", "09.webp", "Lunch break", "tall"),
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
  {
    id: "mountain-hikes",
    title: "Mountain Hikes",
    location: "Rwanda",
    photos: [
      photo("photo-1551632811-561732d1e306", "On the way up", "tall"),
      photo("photo-1501555088652-021faa106b9b", "Almost at the top"),
      photo("photo-1464822759023-fed622ff2c3b", "Worth every step"),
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
