import type { Metadata } from "next";

import { BuilderLayout } from "@/components/builder/BuilderLayout";

export const metadata: Metadata = {
  title: "Builder · CV Builder",
  description:
    "Build, customize, and download your CV. Everything is saved locally in your browser.",
};

export default function BuilderPage() {
  return <BuilderLayout />;
}
