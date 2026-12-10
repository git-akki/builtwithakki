/* The desk setup page (/setup). Items from Akash's labelled setup photo (2026-12-09)
   and the desk photo of 2026-11-07 (public/setup/desk.jpg). Plain strings only.

   Links: each item stores its amazon.in product id (ASIN, the part after /dp/ in a
   product URL). AMAZON_TAG is the Amazon Associates store id (ends in -21); every link
   carries it, so changing it here updates every link. No prices on the page: Amazon
   Associates does not allow showing prices that are not live from Amazon.

   Exact vs similar: an item with `confirm` set is not certain to be Akash's exact
   model, so its link is labelled "Similar" on the page. Remove `confirm` once the
   linked product is confirmed as the one on the desk. */

export const AMAZON_TAG = "yadevakashh0d-21";

export type SetupGroup = "computer" | "input" | "phone" | "desk";

export interface SetupItem {
  name: string;
  /* One short line: what it does on this desk. */
  note: string;
  group: SetupGroup;
  /* amazon.in product id. Leave out for items not bought on Amazon. */
  asin?: string;
  /* Not certain this is the exact product: the link shows as "Similar". */
  confirm?: string;
  /* Where the item sits in desk.jpg, as [x%, y%]. Leave out if not in the photo. */
  spot?: [number, number];
}

export const SETUP_GROUPS: { id: SetupGroup; title: string }[] = [
  { id: "computer", title: "Computer & screens" },
  { id: "input", title: "Keyboard & mouse" },
  { id: "phone", title: "Phone & audio" },
  { id: "desk", title: "Desk & room" },
];

export function amazonLink(item: SetupItem): string | undefined {
  if (!item.asin) return undefined;
  const url = `https://www.amazon.in/dp/${item.asin}`;
  return AMAZON_TAG ? `${url}?tag=${encodeURIComponent(AMAZON_TAG)}` : url;
}

export function isSimilar(item: SetupItem): boolean {
  return Boolean(item.asin && item.confirm);
}

export const SETUP_ITEMS: SetupItem[] = [
  {
    name: "Apple MacBook Air M5 (15-inch)",
    note: "The main machine for client builds and editing.",
    group: "computer",
    asin: "B0GR1528P7",
    spot: [74, 24],
  },
  {
    name: "LG 34-inch UltraWide curved monitor",
    note: "Code on one side, the browser on the other, no second screen needed.",
    group: "computer",
    asin: "B0DTPGB55B",
    confirm: "linked LG 34WR50QK; check the model on the back label",
    spot: [30, 33],
  },
  {
    name: "Amazon Basics monitor arm",
    note: "Clamps to the desk edge and frees the space under the screen.",
    group: "computer",
    asin: "B07DHK5DHN",
    spot: [9.5, 58],
  },
  {
    name: "Portronics laptop stand",
    note: "Raises the laptop to eye level and turns on its base, so it works as a second screen.",
    group: "computer",
    asin: "B0CWS3V8QN",
    confirm: "labelled K1; linked the 360° rotating My Buddy K11",
    spot: [68, 55],
  },
  {
    name: "Honeywell USB-C multiport hub",
    note: "Extra ports for the laptop.",
    group: "computer",
    asin: "B0CHFGHJ5C",
    confirm: "linked the 4-in-1 USB hub; Honeywell also sells 5 and 7 port docks with HDMI",
  },
  {
    name: "HDMI cable",
    note: "Connects the laptop to the monitor.",
    group: "computer",
    asin: "B08R9TBYN7",
    confirm: "brand unknown; linked a 2 m HDMI 2.1 cable",
    spot: [27, 57],
  },
  {
    name: "Kreo Swarm 75 mechanical keyboard",
    note: "Compact layout with purple and white keycaps. The clear cover keeps the dust off.",
    group: "input",
    asin: "B0D83LDF9N",
    spot: [37, 67],
  },
  {
    name: "Logitech MX Master 3S",
    note: "Thumb rest and side scroll wheel for long days.",
    group: "input",
    asin: "B0BP11CDRH",
    spot: [55, 58.5],
  },
  {
    name: "World map desk mat (large)",
    note: "Full-width mat under the keyboard and mouse.",
    group: "input",
    asin: "B0CZ7378GS",
    confirm: "linked Dyazo 800 x 300 mm; many sellers make this design",
    spot: [42, 76],
  },
  {
    name: "Apple iPhone 17 Pro",
    note: "Calls, content and everything on the go.",
    group: "phone",
    asin: "B0FQG1LPVF",
  },
  {
    name: "Kreo USB microphone (white)",
    note: "For voiceovers and calls.",
    group: "phone",
    asin: "B0DQ8QP4CS",
    confirm: "Kreo confirmed; linked the white Kast, could be the Sonik",
    spot: [61.5, 39],
  },
  {
    name: "Mic boom arm",
    note: "Holds the mic close when recording and swings out of the way after.",
    group: "phone",
    asin: "B07JGQ9L5B",
    confirm: "brand unknown; linked a MAONO scissor boom arm",
    spot: [80.5, 63],
  },
  {
    name: "Portronics phone stand",
    note: "Keeps the phone upright beside the keyboard.",
    group: "phone",
    asin: "B0CMZWBCKB",
    confirm: "model unknown; linked the Portronics Mobot III",
    spot: [21.5, 65],
  },
  {
    name: "L-shaped corner desk",
    note: "From a local market. Screen on one wing, laptop and mic on the other.",
    group: "desk",
    spot: [86, 76],
  },
  {
    name: "Star curtain lights",
    note: "Warm lights on the wall behind the desk.",
    group: "desk",
    asin: "B07BLXLY4T",
    confirm: "brand unknown; linked Quace 12-star warm white",
    spot: [54, 4],
  },
  {
    name: "Artificial plant",
    note: "A little green on the desk, no watering needed.",
    group: "desk",
    spot: [55, 31],
  },
];
