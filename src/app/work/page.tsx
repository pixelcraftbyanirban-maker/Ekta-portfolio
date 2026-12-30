import type { Metadata } from "next";
import { WorkShowcase } from "@/components/WorkShowcase";

export const metadata: Metadata = {
  title: "Work — Ekta Sengupta",
  description:
    "Selected graphic design portfolio of Ekta Sengupta across Still Graphics (Logo, Poster, Branding on Behance) and Motion Graphics.",
};

export default function WorkPage() {
  return <WorkShowcase />;
}
