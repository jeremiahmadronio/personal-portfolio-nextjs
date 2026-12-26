import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactClient from "@/components/contact/ContactClient";

const SHOW_CONTACT =
  process.env.NEXT_PUBLIC_SHOW_CONTACT?.toLowerCase() !== "false";

export const metadata: Metadata = {
  title: "Contact | Jeremiah Madronio",
  description:
    "Have an idea? Drop me a line about web apps, backend APIs, management systems, or application security.",
};

export default function ContactPage() {
  if (!SHOW_CONTACT) {
    notFound();
  }
  return <ContactClient />;
}
