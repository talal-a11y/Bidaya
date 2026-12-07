// The workshop survey: unlisted, reached by the QR or its link only. Not in the nav, the sitemap or search.
import type { Metadata } from "next";
import { surveyCopy } from "@/lib/survey";
import SurveyForm from "./SurveyForm";

export const metadata: Metadata = { title: surveyCopy.title, robots: { index: false, follow: false } };

export default function SurveyPage() {
  return <SurveyForm copy={surveyCopy} />;
}
