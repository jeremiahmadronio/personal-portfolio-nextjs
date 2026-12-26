import type { Metadata } from "next";
import ServicesClient from "@/components/services/ServicesClient";

export const metadata: Metadata = {
  title: "Services | Jeremiah",
  description:
    "Web apps, bug fixes, API integrations, web scraping, and clean backend systems built for real workflows.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}
