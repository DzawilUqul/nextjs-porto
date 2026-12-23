import type { ContactContent } from "@/types";
import ContactForm from "./ContactForm";

export default function Contact({ contact }: { contact: ContactContent }) {
  const rows = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { label: "Phone", value: contact.phone, href: `tel:${(contact.phone ?? "").replace(/[^+\d]/g, "")}` },
    { label: "Location", value: contact.location },
  ].filter((r) => r.value?.trim());

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 bg-violet-950 text-white">
      <div className="container relative grid gap-10 py-16 after:absolute after:inset-x-5 after:bottom-0 after:border-b after:border-violet-800 md:after:inset-x-8 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div>
          <h2 id="contact-title" className="title">
            {contact.ctaTitle}
          </h2>
          <p className="mt-5 max-w-[46ch] text-lg text-violet-200">{contact.ctaDescription}</p>
          <dl className="mt-8 space-y-4">
            {rows.map((row) => (
              <div key={row.label}>
                <dt className="text-[15px] text-violet-300">{row.label}</dt>
                <dd className="text-lg font-semibold [overflow-wrap:anywhere]">
                  {row.href ? (
                    <a
                      href={row.href}
                      className="underline decoration-violet-500 decoration-2 underline-offset-4 hover:decoration-white"
                    >
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        {contact.formspreeId && <ContactForm formId={contact.formspreeId} email={contact.email} />}
      </div>
    </section>
  );
}
