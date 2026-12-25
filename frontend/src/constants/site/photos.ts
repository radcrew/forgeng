// Every photo on the public site is listed here, so alt text and sizes live in
// one place. All photos are from Unsplash and used under the Unsplash License:
// https://unsplash.com/license

export interface SitePhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const scene = (file: string, alt: string): SitePhoto => ({
  src: `/site/photos/${file}.jpg`,
  alt,
  width: 1600,
  height: 1000,
});

const portrait = (file: string, alt: string): SitePhoto => ({
  src: `/site/photos/${file}.jpg`,
  alt,
  width: 640,
  height: 800,
});

export const PHOTOS = {
  pairCoding: scene(
    "pair-coding-monitors",
    "Two developers working side by side in front of monitors full of code",
  ),
  developersAtDesks: scene(
    "developers-at-desks",
    "Developers working on laptops and monitors at a shared desk",
  ),
  whiteboardSession: scene(
    "team-whiteboard-session",
    "A team on sofas with laptops while one person presents a whiteboard of notes",
  ),
  hackathon: scene(
    "developer-laptop-hackathon",
    "A developer in a hackathon shirt working on a laptop at a busy table",
  ),
  chalkboardPlanning: scene(
    "team-chalkboard-planning",
    "A woman sketching a plan on a whiteboard while her team watches",
  ),
  engineerOffice: portrait(
    "portrait-engineer-office",
    "Portrait of an experienced engineer holding his glasses in an office",
  ),
  youngManGlasses: portrait(
    "portrait-young-man-glasses",
    "Close portrait of a smiling young man in round glasses",
  ),
  womanLaptop: portrait(
    "portrait-woman-laptop",
    "A woman laughing while working on a laptop",
  ),
  womanBlazer: portrait(
    "portrait-woman-blazer",
    "Portrait of a smiling woman in glasses and a pink blazer",
  ),
  manSmiling: portrait(
    "portrait-man-smiling",
    "Portrait of a smiling young man in glasses",
  ),
  womanWhiteShirt: portrait(
    "portrait-woman-white-shirt",
    "Portrait of a young woman in a white shirt",
  ),
  womanBraids: portrait(
    "portrait-woman-braids",
    "Portrait of a smiling woman with braids and folded arms",
  ),
} satisfies Record<string, SitePhoto>;

// The photographers of the set above. Which file came from which photo was
// not recorded when the set was chosen, so this is a list for the set.
export const PHOTO_CREDITS = [
  { photographer: "Christina @ wocintechchat.com", url: "https://unsplash.com/photos/50TkCaP8M3A" },
  { photographer: "tommao wang", url: "https://unsplash.com/photos/A2j242oN6qc" },
  { photographer: "Christina @ wocintechchat.com", url: "https://unsplash.com/photos/PlikkWB79qs" },
  { photographer: "Christina @ wocintechchat.com", url: "https://unsplash.com/photos/lFntEHwQvi4" },
  { photographer: "Vitaly Gariev", url: "https://unsplash.com/photos/kNrwLCaJfgg" },
  { photographer: "Vitaly Gariev", url: "https://unsplash.com/photos/ZOPIJ2m7cPY" },
  { photographer: "Christina @ wocintechchat.com", url: "https://unsplash.com/photos/YCrgxs3e9lY" },
  { photographer: "Vitaly Gariev", url: "https://unsplash.com/photos/CdTQI-Nh7J4" },
  { photographer: "Alvaro Reyes", url: "https://unsplash.com/photos/KhmfoQEindg" },
  { photographer: "Compagnons", url: "https://unsplash.com/photos/ak4hmkNSU8g" },
  { photographer: "Alvaro Reyes", url: "https://unsplash.com/photos/fSWOVc3e06w" },
  { photographer: "Austin Distel", url: "https://unsplash.com/photos/wD1LRb9OeEo" },
];
