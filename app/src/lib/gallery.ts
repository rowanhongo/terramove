/**
 * Highlights from past trips, shown on /gallery. Each album is one trip.
 *
 * Every album uses real trip photos (via own()). To add more, drop files in
 * app/public/gallery/<album-id>/ and add an own("<album-id>", "<file>", "caption") entry.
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
      own("twin-lakes-trip", "01.webp", "Hands in the water on the boat ride"),
      own("twin-lakes-trip", "03.webp", "Pitching tents by the lake"),
      own("twin-lakes-trip", "04.webp", "Bus is here, let's go", "tall"),
      own("twin-lakes-trip", "02.webp", "Glassy water between the hills"),
      own("twin-lakes-trip", "05.webp", "Waterfall stop on the way"),
      own("twin-lakes-trip", "06.webp", "Down to the shore"),
      own("twin-lakes-trip", "10.webp", "Made it to camp", "tall"),
      own("twin-lakes-trip", "07.webp", "Everyone wanted to touch the lake"),
      own("twin-lakes-trip", "08.webp", "Sunset over the water", "tall"),
      own("twin-lakes-trip", "11.webp", "The view from camp"),
      own("twin-lakes-trip", "12.webp", "Tents up for the night", "tall"),
      own("twin-lakes-trip", "09.webp", "Boats resting at golden hour"),
      own("twin-lakes-trip", "13.webp", "Last light over the lake", "tall"),
      own("twin-lakes-trip", "14.webp", "Around the fire after dark", "tall"),
    ],
  },
  {
    id: "volcanoes-gorilla-trekking",
    title: "Gorilla Trekking",
    location: "Volcanoes National Park",
    photos: [
      own("volcanoes-gorilla-trekking", "02.webp", "A young gorilla in the undergrowth", "tall"),
      own("volcanoes-gorilla-trekking", "03.webp", "Face to face with the gorillas"),
      own("volcanoes-gorilla-trekking", "01.webp", "A mother and her baby", "tall"),
      own("volcanoes-gorilla-trekking", "05.webp", "Selfie with a gorilla just behind", "tall"),
      own("volcanoes-gorilla-trekking", "06.webp", "The family crossing a clearing"),
      own("volcanoes-gorilla-trekking", "07.webp", "Close enough to hear them eat", "tall"),
      own("volcanoes-gorilla-trekking", "09.webp", "Briefing at the park headquarters in Kinigi", "tall"),
      own("volcanoes-gorilla-trekking", "10.webp", "Walking sticks ready, about to set off", "tall"),
      own("volcanoes-gorilla-trekking", "11.webp", "Making friends with the local kids"),
      own("volcanoes-gorilla-trekking", "12.webp", "All smiles after the trek", "tall"),
      own("volcanoes-gorilla-trekking", "13.webp", "Celebrating with certificates at the end of the day"),
      own("volcanoes-gorilla-trekking", "14.webp", "Early start: loading up before dawn"),
    ],
  },
  {
    id: "kigali-city-tours",
    title: "Kigali City Tours",
    location: "Kigali",
    photos: [
      own("kigali-city-tours", "01.webp", "The whole group at the KIGALI sign"),
      own("kigali-city-tours", "08.webp", "Strolling the car-free zone", "tall"),
      own("kigali-city-tours", "03.webp", "Kigali Genocide Memorial", "tall"),
      own("kigali-city-tours", "04.webp", "Sculptures at the memorial"),
      own("kigali-city-tours", "05.webp", "Colourful fabrics at the market", "tall"),
      own("kigali-city-tours", "06.webp", "Handmade baskets and crafts", "tall"),
      own("kigali-city-tours", "07.webp", "Shopping in the market", "tall"),
      own("kigali-city-tours", "09.webp", "Outside the Kigali Convention Centre", "tall"),
      own("kigali-city-tours", "02.webp", "Posing at the KIGALI sign"),
      own("kigali-city-tours", "12.webp", "A gorilla photo stop in town", "tall"),
      own("kigali-city-tours", "13.webp", "Lunch break with a cold drink", "tall"),
      own("kigali-city-tours", "10.webp", "Group photo in the shade"),
      own("kigali-city-tours", "11.webp", "Ending the day with a bike ride"),
    ],
  },
  {
    id: "gorilla-naming-site",
    title: "Gorilla Naming Site",
    location: "Kinigi, Musanze",
    photos: [
      own("gorilla-naming-site", "01.webp", "Jumping for joy under the giant gorillas"),
      own("gorilla-naming-site", "03.webp", "The whole group at the woven hut"),
      own("gorilla-naming-site", "04.webp", "Selfie with the silverback"),
      own("gorilla-naming-site", "05.webp", "Sitting in a gorilla's hand"),
      own("gorilla-naming-site", "09.webp", "Squad pose by the sculptures"),
      own("gorilla-naming-site", "11.webp", "Walking through the woven arches"),
      own("gorilla-naming-site", "07.webp", "The elephant sculpture", "tall"),
      own("gorilla-naming-site", "10.webp", "Inside the traditional hut"),
      own("gorilla-naming-site", "08.webp", "Gourds and stools inside the hut"),
      own("gorilla-naming-site", "02.webp", "Two of the famous gorilla statues"),
      own("gorilla-naming-site", "12.webp", "Taking a break at the hut"),
    ],
  },
  {
    id: "mountain-hikes",
    title: "Mountain Hikes",
    location: "Mt Kanyinya and hills around Kigali",
    photos: [
      own("mountain-hikes", "d01.webp", "Hiking poles out, hills ahead"),
      own("mountain-hikes", "k01.webp", "Catching our breath at the viewpoint, Mt Kanyinya"),
      own("mountain-hikes", "d03.webp", "All smiles on the trail"),
      own("mountain-hikes", "k04.webp", "The suspension bridge on Mt Kanyinya", "tall"),
      own("mountain-hikes", "d02.webp", "The whole crew on the move"),
      own("mountain-hikes", "k02.webp", "Picked up some local fans on the way", "tall"),
      own("mountain-hikes", "k03.webp", "Trail done. Congratulations sign earned", "tall"),
      own("mountain-hikes", "d04.webp", "Hike buddies"),
      own("mountain-hikes", "k06.webp", "Crossing the bridge over the forest", "tall"),
      own("mountain-hikes", "d05.webp", "Single file up the narrow path"),
      own("mountain-hikes", "k05.webp", "Bridge selfie"),
      own("mountain-hikes", "k08.webp", "Posing mid-bridge", "tall"),
      own("mountain-hikes", "d06.webp", "Through the village"),
      own("mountain-hikes", "k07.webp", "Rest stop under the trees"),
      own("mountain-hikes", "k09.webp", "Valley views from the trail", "tall"),
      own("mountain-hikes", "d07.webp", "Nearly there"),
    ],
  },
];

export const albumById = (id: string | null) => ALBUMS.find((a) => a.id === id);

/**
 * Quotes from people who left feedback AND ticked "you can share this".
 * Copy them over from the "Feedback" tab of the TerraMove Google Sheet. The "What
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
