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

const photo = (file: string, alt: string, width: number, height: number): SitePhoto => ({
  src: `/site/photos/${file}.jpg`,
  alt,
  width,
  height,
});

export const PHOTOS = {
  // The mountain story of the home page: climbing alone, climbing as a roped
  // team, the summit, and a hand that pulls the next climber up.
  climbTeam: photo(
    "climb-team",
    "A team of five climbers in a line, ascending a steep snow slope under a clear blue sky",
    2400,
    1603,
  ),
  climbAlone: photo(
    "climb-solo",
    "A lone hiker standing on a dark mountain ridge, surrounded by heavy storm clouds",
    1800,
    1714,
  ),
  summitTeam: photo(
    "summit-together",
    "A group of people celebrating with raised arms on a mountain peak at dusk",
    1800,
    1406,
  ),
  helpingHand: photo(
    "helping-hand",
    "At sunset, one climber reaches down and pulls another up a steep rock by the hand",
    1200,
    1800,
  ),
  // One photo per step of the program. All of them show remote work.
  stepApply: photo(
    "step-apply",
    "A young man at a desk at home late in the evening, typing on a laptop",
    1600,
    1067,
  ),
  stepInterview: photo(
    "step-interview",
    "A young man at home smiling during a video call interview on his laptop",
    1600,
    1067,
  ),
  stepTrain: photo(
    "step-train",
    "A young developer wearing headphones, focused on his screens at home",
    1600,
    1067,
  ),
  stepHired: photo(
    "step-hired",
    "A young man smiling and making a fist of joy in front of his laptop",
    1600,
    1185,
  ),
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
  { photographer: "Hendrik Morkel", url: "https://unsplash.com/photos/nxc15snaKHw" },
  { photographer: "Irvin Aloise", url: "https://unsplash.com/photos/rkkywhpvkOk" },
  { photographer: "Natalie Pedigo", url: "https://unsplash.com/photos/wJK9eTiEZHY" },
  { photographer: "Bobby Thapa", url: "https://unsplash.com/photos/hynxiq1NP0E" },
  { photographer: "Alexander Nrjwolf", url: "https://unsplash.com/photos/eOh_5QT95T0" },
  { photographer: "LinkedIn Sales Solutions", url: "https://unsplash.com/photos/6ie6OjshvWg" },
  { photographer: "Nubelson Fernandes", url: "https://unsplash.com/photos/eMfxqC6hDXs" },
  { photographer: "Francis Ledger", url: "https://unsplash.com/photos/JpYWVC_dnLw" },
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
