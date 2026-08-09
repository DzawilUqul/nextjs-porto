"use client";

import React, { useEffect, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { FaCheckCircle } from "react-icons/fa";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import Socials from "./Socials";
import type { ContactContent, SocialLink } from "@/types";

interface ContactProps {
  contact: ContactContent;
  socials?: SocialLink[];
}

const Contact: React.FC<ContactProps> = ({ contact, socials = [] }) => {
  const [state, handleSubmit] = useForm(contact.formspreeId);
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    message: "",
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    if (state.succeeded) {
      setShowSuccess(true);
      setFormData({ firstname: "", lastname: "", email: "", phone: "", message: "" });
      const timer = setTimeout(() => setShowSuccess(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [state.succeeded]);

  return (
    <Section id="contact" className="bg-slate-50/70">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-14 lg:gap-20">
        {/* ── Left: copy + info ── */}
        <div>
          <SectionHeading
            kicker="06 — Contact"
            title={contact.ctaTitle}
            description={contact.ctaDescription}
          />

          <ul className="space-y-4 -mt-4">
            {[
              { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
              { label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/[^+\d]/g, "")}` },
              { label: "Location", value: contact.location, href: undefined },
            ].map((item) => (
              <li key={item.label} className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-50 text-violet-600">
                  <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-[15px] font-medium text-foreground hover:text-violet-600 transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-[15px] font-medium text-foreground">{item.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Find me on
            </p>
            <Socials
              socials={socials}
              containerStyles="flex items-center gap-3"
              iconStyles="text-base w-10 h-10 border border-slate-200 rounded-full text-slate-600 flex items-center justify-center hover:border-violet-500 hover:text-violet-600 transition-colors"
            />
          </div>
        </div>

        {/* ── Right: form card ── */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(formData);
          }}
          className="rounded-3xl border border-slate-300 bg-white p-7 lg:p-9 shadow-card space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="firstname" className="mb-2 block text-sm font-medium text-foreground">
                First name <span className="text-violet-600">*</span>
              </label>
              <input type="text" id="firstname" name="firstname" className="input" placeholder="John" required value={formData.firstname} onChange={handleChange} />
            </div>
            <div>
              <label htmlFor="lastname" className="mb-2 block text-sm font-medium text-foreground">
                Last name <span className="text-violet-600">*</span>
              </label>
              <input type="text" id="lastname" name="lastname" className="input" placeholder="Doe" required value={formData.lastname} onChange={handleChange} />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
              Email <span className="text-violet-600">*</span>
            </label>
            <input type="email" id="email" name="email" className="input" placeholder="you@email.com" required value={formData.email} onChange={handleChange} />
            <ValidationError field="email" prefix="Email" errors={state.errors} />
          </div>

          <div>
            <label htmlFor="phone" className="mb-2 block text-sm font-medium text-foreground">
              Phone
            </label>
            <input type="tel" id="phone" name="phone" className="input" placeholder="+62 812 3456 7890" value={formData.phone} onChange={handleChange} />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
              Message <span className="text-violet-600">*</span>
            </label>
            <textarea id="message" name="message" className="textarea" placeholder="Tell me about your project..." rows={5} required value={formData.message} onChange={handleChange} />
            <ValidationError field="message" prefix="Message" errors={state.errors} />
          </div>

          <button type="submit" disabled={state.submitting} className="btn btn-accent w-full">
            {state.submitting ? (
              <span>Sending...</span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                Send Message
                <FaCheckCircle
                  className={`transition-opacity duration-500 ${showSuccess ? "opacity-100" : "opacity-0"}`}
                />
              </span>
            )}
          </button>

          {showSuccess && (
            <p className="text-center text-sm font-medium text-emerald-600">
              Message sent! I&apos;ll get back to you soon.
            </p>
          )}
        </form>
      </div>
    </Section>
  );
};

export default Contact;