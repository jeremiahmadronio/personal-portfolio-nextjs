import type { Metadata } from "next";
import ContactClient from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact | Jeremiah Madronio",
  description:
    "Have an idea? Drop me a line about web apps, backend APIs, management systems, or application security.",
};

export default function ContactPage() {
  return <ContactClient />;
}
