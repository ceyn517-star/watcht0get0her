export type ReleaseEntry = {
  version: string;
  date: string;
  highlights: string[];
  downloadUrl?: string;
};

export const DOWNLOAD_URL = "https://gofile.io/d/Ettwkd";

export const releases: ReleaseEntry[] = [
  {
    version: "1.0.0",
    date: "2026-04-09",
    highlights: [
      "Synchronized playback for watch parties",
      "Voice chat while watching",
      "Private rooms with invite codes",
    ],
    downloadUrl: DOWNLOAD_URL,
  },
];
