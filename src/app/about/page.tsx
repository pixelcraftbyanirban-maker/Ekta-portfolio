import type { Metadata } from "next";
import { AboutInteractiveDossier } from "@/components/AboutInteractiveDossier";

export const metadata: Metadata = {
  title: "About — Ekta Sengupta",
  description:
    "Profile, Jadavpur University Multimedia & Graphics education, Adobe & Autodesk 3ds Max skills, personal strengths, and culinary aesthetics of Ekta Sengupta.",
};

export default function AboutPage() {
  return <AboutInteractiveDossier />;
}
