/**
 * All the words on the site that you are likely to change.
 */
export const site = {
  name: "Mara Voss",
  firstName: "Mara",
  lastName: "Voss",
  role: "Voice actor",
  // Placeholder from the design. Replace it with your real address before launch.
  // Messages from the form also go here unless CONTACT_TO_EMAIL is set.
  email: "hello@maravoss.example",
  description:
    "A grounded voice with a wry edge. For brands, characters, and stories that stick.",
};

export type Demo = {
  /** Also the cover image name: public/reels/<id>.jpg */
  id: string;
  title: string;
  description: string;
  /** Paste the link from Instagram: Share > Copy link. The account must be public. */
  instagramUrl: string;
  /** Shown until there is a cover image. */
  waveform: string;
};

export const demos: Demo[] = [
  {
    id: "commercial",
    title: "Commercial",
    description: "Warm, conversational, and dry-witted.",
    instagramUrl: "",
    waveform: "/icons/wave-commercial.svg",
  },
  {
    id: "character",
    title: "Character",
    description: "Distinct voices for animation and games.",
    instagramUrl: "",
    waveform: "/icons/wave-character.svg",
  },
  {
    id: "narration",
    title: "Narration",
    description: "Clear, intimate reads with an easy pace.",
    instagramUrl: "",
    waveform: "/icons/wave-narration.svg",
  },
];

export const capabilities = [
  ["Recording", "Remote home studio"],
  ["Sessions", "Live direction available"],
  ["Delivery", "Edited WAV or MP3"],
] as const;

export const briefChecklist = [
  ["Project type", "Ad, game, narration, or other"],
  ["Voice direction", "Tone, references, or a script"],
  ["Timeline", "Session date and delivery deadline"],
] as const;
