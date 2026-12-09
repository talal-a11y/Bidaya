// The end-of-night feedback form: a rating, was it useful, why, and how to do it better. Anonymous:
// it asks for no name and no email, and nothing links an answer to the survey. Unlisted.
import type { Metadata } from "next";
import { surveyCopy } from "@/lib/survey";
import FeedbackForm from "./FeedbackForm";

export const metadata: Metadata = { title: surveyCopy.feedback.title, robots: { index: false, follow: false } };

export default function FeedbackPage() {
  return <FeedbackForm copy={surveyCopy} />;
}
