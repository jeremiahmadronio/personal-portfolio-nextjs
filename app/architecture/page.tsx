import type { Metadata } from "next";
import ArchitectureClient from "@/components/architecture/ArchitectureClient";

export const metadata: Metadata = {
  title: "Architecture & Tech Stack — Jeremiah",
  description:
    "Backend architecture blueprints, Java & Spring Boot stack, Application Security practices, and cloud engineering.",
};

export default function ArchitecturePage() {
  return <ArchitectureClient />;
}
