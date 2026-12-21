import type { Metadata } from "next";
import { PosterStage } from "./PosterStage";

// Internal render target for scripts/posters.mjs. Not linked, not indexed.
export const metadata: Metadata = { title: "Poster", robots: { index: false, follow: false } };

export default function PosterPage() {
  return <PosterStage />;
}
