import type { Metadata } from "next";
import AboutClient from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title: "About | Jeremiah",
  description:
    "About Jeremiah, a backend-first software engineer focused on Java, Spring Boot, and application security.",
};

export default function AboutPage() {
  return <AboutClient />;
}
