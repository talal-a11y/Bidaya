// Questions during the session: a name (never shown on the screen) and one question at a time. Unlisted.
import type { Metadata } from "next";
import { surveyCopy } from "@/lib/survey";
import AskForm from "./AskForm";

export const metadata: Metadata = { title: surveyCopy.ask.title, robots: { index: false, follow: false } };

export default function AskPage() {
  return <AskForm copy={surveyCopy} />;
}
