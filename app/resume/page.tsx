import type { Metadata } from "next";
import { ResumeView } from "@/components/ResumeView";

export const metadata: Metadata = {
  title: "Resume — Palash Johri | Full-Stack & AI Systems Engineer",
  description:
    "Single-source-of-truth engineering resume for Palash Johri: Chryselys, FlowSpace, Jennings Consulting, URLINK, rthetapi, IIT Madras, ZJU/UIUC, plus downloadable 1-page ATS PDF and /llms.txt.",
};

export default function ResumePage() {
  return <ResumeView />;
}
