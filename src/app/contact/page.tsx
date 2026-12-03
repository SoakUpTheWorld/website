import type { Metadata } from "next";
import { contact } from "@/content/contact";
import { ContactUsForm } from "@/components/ContactUsForm";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: contact.title };

export default function ContactPage() {
  return (
    <div className="pb-8">
      <PageHead eyebrow={contact.eyebrow} title={contact.title} intro={contact.intro} />
      <div className="mt-8 max-w-xl">
        <ContactUsForm />
      </div>
    </div>
  );
}
