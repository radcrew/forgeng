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

const photo = (file: string, alt: string, width: number, height: number): SitePhoto => ({
  src: `/site/photos/${file}.jpg`,
  alt,
  width,
  height,
});

export const PHOTOS = {
  // A hand that pulls the next climber up, for the supporters section.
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
  whiteboardSession: scene(
    "team-whiteboard-session",
    "A team on sofas with laptops while one person presents a whiteboard of notes",
  ),
  chalkboardPlanning: scene(
    "team-chalkboard-planning",
    "A woman sketching a plan on a whiteboard while her team watches",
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
