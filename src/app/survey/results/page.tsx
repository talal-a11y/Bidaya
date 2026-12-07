// The room's answers, live. Opens only from its private link (the key rides in the address).
import type { Metadata } from "next";
import { surveyCopy } from "@/lib/survey";
import Results from "./Results";

export const metadata: Metadata = { title: surveyCopy.results.title, robots: { index: false, follow: false } };

export default async function ResultsPage({ searchParams }: { searchParams: Promise<{ k?: string }> }) {
  const { k } = await searchParams;
  return <Results copy={surveyCopy} k={typeof k === "string" ? k : ""} />;
}
