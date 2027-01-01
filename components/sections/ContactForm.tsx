"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Card from "@/components/ui/Card";
import ContactHero from "@/components/sections/ContactHero";
import OfferingGraphic, { type OfferingGraphicName } from "@/components/sections/OfferingGraphic";
import type { BuildStage } from "@/components/sections/BuildGraphic";
import Button from "@/components/ui/Button";
import { track } from "@vercel/analytics";

const expectations: { title: string; text: string; graphic: OfferingGraphicName }[] = [
  { title: "30-minute discovery call", text: "We'll discuss your current GTM challenges and goals.", graphic: "align" },
  { title: "Full audit", text: "We'll analyze your tech stack, data flows and processes.", graphic: "integrate" },
  { title: "Clear recommendations", text: "You'll receive a detailed report with prioritized next steps.", graphic: "automate" },
];

const fields = [
  { name: "email", label: "Email address", type: "email", placeholder: "you@company.com", autoComplete: "email", required: true },
  { name: "name", label: "Full name", type: "text", placeholder: "", autoComplete: "name", required: false },
  { name: "company", label: "Company", type: "text", placeholder: "", autoComplete: "organization", required: false },
  { name: "phone", label: "Phone number", type: "tel", placeholder: "", autoComplete: "tel", required: false },
] as const;

export default function ContactForm() {
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    company: "",
    phone: "",
    website: "", // Honeypot field (should remain empty)
  });

  const [startedAt] = useState(() => Date.now());
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Client-side validation
  const validateForm = (): string | null => {
    // Email validation
    if (!formData.email.trim()) {
      return "Email is required";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return "Please provide a valid email address";
    }

    // Check for disposable email
    const disposableDomains = ["tempmail", "guerrillamail", "10minutemail", "mailinator"];
    const emailDomain = formData.email.split("@")[1].toLowerCase();
    if (disposableDomains.some((domain) => emailDomain.includes(domain))) {
      return "Please use a business email address";
    }

    // Name validation (optional but if provided, must be valid)
    if (formData.name && (formData.name.length < 2 || formData.name.length > 100)) {
      return "Name must be between 2 and 100 characters";
    }

    // Company validation (optional but if provided, must be valid)
    if (formData.company && (formData.company.length < 2 || formData.company.length > 100)) {
      return "Company name must be between 2 and 100 characters";
    }

    // Phone validation (optional but if provided, must be valid)
    if (formData.phone) {
      const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
      if (!phoneRegex.test(formData.phone.replace(/\s/g, ""))) {
        return "Please provide a valid phone number";
      }
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Client-side validation
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData, startedAt }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit form");
      }

      track("lead_submitted", { source: "contact_form" });
      setSubmitted(true);
      setFormData({ email: "", name: "", company: "", phone: "", website: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred. Please try again.");
      console.error("Form submission error:", err);
    } finally {
      setLoading(false);
    }
  };

  const thanks = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (submitted) thanks.current?.focus();
  }, [submitted]);

  // The drawing connects as details are added, and goes live once the request is sent.
  const filled = fields.filter((f) => formData[f.name].trim().length > 1).length;
  const stage = (submitted ? 4 : Math.min(filled, 3)) as BuildStage;

  return (
    <>
      <section className="py-14 lg:py-20 bg-gradient-to-br from-gray-950 via-gray-900 to-primary-950">
        <div className="container-custom grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <ContactHero stage={stage} />

          {submitted ? (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <Card className="py-14 text-center">
                <svg viewBox="0 0 64 64" fill="none" className="mx-auto mb-6 h-16 w-16" aria-hidden="true">
                  <circle cx={32} cy={32} r={32} fill="#7FC6C4" fillOpacity={0.2} />
                  <motion.path
                    d="M20 33l8 8 16-18"
                    stroke="#7FC6C4"
                    strokeWidth={4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
                  />
                </svg>
                <h2 ref={thanks} tabIndex={-1} className="mb-4 text-2xl font-bold text-gray-100 outline-none">Thank you</h2>
                <p className="mb-6 text-gray-400">
                  We&apos;ve received your request. Our team will reach out within 24 hours to schedule your GTM audit.
                </p>
                <Button href="/" variant="primary">Return to Home</Button>
              </Card>
            </motion.div>
          ) : (
            <Card>
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
                    {error}
                  </div>
                )}

                {fields.map((field) => (
                  <div key={field.name}>
                    <label htmlFor={field.name} className="mb-2 block text-sm font-medium text-gray-300">
                      {field.label}
                      {!field.required && <span className="font-normal text-gray-400"> (optional)</span>}
                    </label>
                    <input
                      type={field.type}
                      id={field.name}
                      name={field.name}
                      required={field.required}
                      autoComplete={field.autoComplete}
                      value={formData[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-gray-100 placeholder-gray-500 focus:border-primary-400 focus:ring-2 focus:ring-primary-400"
                    />
                  </div>
                ))}

                {/* Honeypot field - hidden from users */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input type="text" id="website" name="website" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" />
                </div>

                <Button type="submit" variant="primary" className="w-full" disabled={loading}>
                  {loading ? "Submitting..." : "Request Audit"}
                </Button>
              </form>
            </Card>
          )}
        </div>
      </section>

      <section className="section-padding bg-gray-950">
        <div className="container-custom">
          <h2 className="mb-12 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-100">What to Expect</h2>
          <ol className="grid gap-10 md:grid-cols-3 lg:gap-14">
            {expectations.map((item, i) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group"
              >
                <div className="rounded-xl border border-gray-800 bg-gray-900 px-4 py-7">
                  <OfferingGraphic name={item.graphic} />
                </div>
                <h3 className="mb-2 mt-6 text-xl font-semibold text-white">{item.title}</h3>
                <p className="text-gray-400">{item.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
