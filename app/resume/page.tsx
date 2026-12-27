import type { Metadata } from "next";
import { ResumeView } from "@/components/ResumeView";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume for Palash Johri — Full-Stack & Agentic AI Engineer. PDF, JSON Resume & /llms.txt.",
};

export default function ResumePage() {
  return <ResumeView />;
}
