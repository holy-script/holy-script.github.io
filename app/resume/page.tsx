import type { Metadata } from "next";
import { ResumeView } from "@/components/ResumeView";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Single-source engineering resume for Palash Johri: Full-Stack & Agentic AI Engineer, 1-page ATS PDF, JSON Resume & /llms.txt.",
};

export default function ResumePage() {
  return <ResumeView />;
}
