import React, { useState } from "react";
import { siteConfig } from "../../content/site.ts";

export const ContactCta: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deliveredViaApi, setDeliveredViaApi] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Webflow & CMS Development",
    details: "",
    companyBotTrap: "", // Honeypot
  });
  const [error, setError] = useState("");
  const [invalidFields, setInvalidFields] = useState<{
    name?: boolean;
    email?: boolean;
    details?: boolean;
  }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError("");
    setInvalidFields({});

    // If honeypot is filled, silent exit
    if (formData.companyBotTrap) return;

    const missingName = !formData.name.trim();
    const missingEmail = !formData.email.trim();
    const missingDetails = !formData.details.trim();

    if (missingName || missingEmail || missingDetails) {
      setInvalidFields({
        name: missingName,
        email: missingEmail,
        details: missingDetails,
      });
      setError("Please fill in all required fields.");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setInvalidFields({ email: true });
      setError("Please provide a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${siteConfig.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            projectType: formData.projectType,
            message: formData.details.trim(),
            _subject: `Portfolio Enquiry: ${formData.projectType} — ${formData.name.trim()}`,
            _template: "table",
            _captcha: "false",
          }),
        },
      );

      if (response.ok) {
        const result = (await response.json().catch(() => null)) as {
          success?: boolean | string;
        } | null;
        setDeliveredViaApi(
          result?.success === true || result?.success === "true",
        );
      } else {
        setDeliveredViaApi(false);
      }
      setSubmitted(true);
    } catch {
      // Network or offline fallback: still confirm locally and expose direct email/WhatsApp dispatch
      setDeliveredViaApi(false);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoSubject = encodeURIComponent(
    `Project Enquiry: ${formData.projectType} — ${formData.name}`,
  );
  const plainSummary = `Hi Ranjit Rajan,\n\nName: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${formData.projectType}\n\nProject Scope & Timeline:\n${formData.details}\n`;
  const mailtoBody = encodeURIComponent(plainSummary);
  const mailtoUrl = `mailto:${siteConfig.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  const whatsappMessage = encodeURIComponent(
    `Hi Ranjit Rajan, my name is ${formData.name} (${formData.email}). I want to discuss a ${formData.projectType} project: ${formData.details}`,
  );
  const whatsappUrl = `https://wa.me/919895311062?text=${whatsappMessage}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(plainSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pb-24 sm:pb-28 pt-4"
      data-mode="void"
    >
      <div className="bg-[#121622] rounded-[24px] p-6 sm:p-10 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start shadow-xl shadow-[#121622]/10">
        {/* Left Editorial Column (5 cols) */}
        <div className="lg:col-span-5 text-[#FAF8F4]">
          <span className="text-xs text-[#8CA5FF] uppercase tracking-[0.12em] font-bold block mb-3">
            Contact
          </span>

          <h2
            id="cta-heading"
            className="text-3xl sm:text-5xl font-bold tracking-tight text-[#FAF8F4] leading-[1.06] mb-5"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Have a project in mind?
          </h2>

          <p className="text-base text-[#A8B2C8] leading-relaxed mb-8 max-w-md">
            Tell me a bit about what you&apos;re building, your timeline, or any
            existing designs. I usually reply within one business day.
          </p>

          <div className="space-y-4 pt-6 border-t border-[#27304A] text-sm">
            <div>
              <span className="text-xs text-[#A8B2C8] block mb-1">Email</span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-[#FAF8F4] hover:text-[#8CA5FF] transition-colors"
              >
                {siteConfig.email}
              </a>
            </div>
            <div>
              <span className="text-xs text-[#A8B2C8] block mb-1">WhatsApp</span>
              <a
                href={siteConfig.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#FAF8F4] hover:text-[#8CA5FF] transition-colors"
              >
                {siteConfig.whatsapp.displayPhone} ↗
              </a>
            </div>
          </div>
        </div>

        {/* Right Form Card (7 cols) */}
        <div className="lg:col-span-7 bg-[#FAF8F4] text-[#16181D] p-6 sm:p-8 md:p-10 rounded-[16px]">
          {submitted ? (
            <div
              className="py-6 text-center space-y-6"
              role="alert"
              aria-live="polite"
            >
              <div className="w-12 h-12 rounded-full bg-[#177253] text-[#FAF8F4] flex items-center justify-center mx-auto font-bold text-xl">
                ✓
              </div>
              <h3
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#16181D]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {deliveredViaApi ? "Enquiry sent" : "Ready to send"}
              </h3>
              <p className="text-sm text-[#575B66] max-w-md mx-auto leading-relaxed">
                {deliveredViaApi
                  ? `Thanks, ${formData.name}. Your message has been sent to ${siteConfig.email}. You can also reach out directly below.`
                  : `Thanks, ${formData.name}. Choose how you'd like to send your project summary to ${siteConfig.email} or WhatsApp.`}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={mailtoUrl}
                  className="w-full sm:w-auto rounded-full bg-[#FFFFFF] border border-[#9B958B] hover:border-[#16181D] px-6 py-3 text-xs font-bold text-[#16181D] transition-colors"
                >
                  Open in Email Client
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto rounded-full bg-[#2447E5] px-6 py-3 text-xs font-bold text-[#FAF8F4] hover:bg-[#1B38BD] transition-colors"
                >
                  Send on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full sm:w-auto rounded-full bg-[#F2EDE4] border border-[#E2DACD] hover:border-[#CEC4B4] px-5 py-3 text-xs font-semibold text-[#575B66] hover:text-[#16181D] transition-colors cursor-pointer"
                >
                  {copied ? "Copied ✓" : "Copy Summary"}
                </button>
              </div>

              <div className="pt-4 border-t border-[#E2DACD]">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setDeliveredViaApi(false);
                    setCopied(false);
                    setFormData({
                      name: "",
                      email: "",
                      projectType: "Webflow & CMS Development",
                      details: "",
                      companyBotTrap: "",
                    });
                  }}
                  className="text-xs text-[#575B66] hover:text-[#16181D] underline underline-offset-4 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              {error && (
                <div
                  id="contact-form-error"
                  className="p-3.5 bg-[#DC2626]/10 border border-[#DC2626]/40 rounded-[8px] text-[#B91C1C] text-xs font-semibold"
                  role="alert"
                >
                  {error}
                </div>
              )}

              {/* Honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="companyBotTrap">
                  Company Security Question
                </label>
                <input
                  id="companyBotTrap"
                  name="companyBotTrap"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.companyBotTrap}
                  onChange={(e) =>
                    setFormData({ ...formData, companyBotTrap: e.target.value })
                  }
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="client-name"
                    className="block text-xs font-bold text-[#16181D] mb-2"
                  >
                    Your name *
                  </label>
                  <input
                    id="client-name"
                    name="name"
                    autoComplete="name"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={invalidFields.name || undefined}
                    aria-describedby={invalidFields.name ? "contact-form-error" : undefined}
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Alex Morgan"
                    className="w-full bg-[#FFFFFF] border border-[#9B958B] focus:border-[#2447E5] text-[#16181D] rounded-[8px] px-4 py-3 text-sm placeholder-[#686C78] outline-none transition-colors duration-150"
                  />
                </div>
                <div>
                  <label
                    htmlFor="client-email"
                    className="block text-xs font-bold text-[#16181D] mb-2"
                  >
                    Email address *
                  </label>
                  <input
                    id="client-email"
                    name="email"
                    autoComplete="email"
                    type="email"
                    required
                    aria-required="true"
                    aria-invalid={invalidFields.email || undefined}
                    aria-describedby={invalidFields.email ? "contact-form-error" : undefined}
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="alex@company.com"
                    className="w-full bg-[#FFFFFF] border border-[#9B958B] focus:border-[#2447E5] text-[#16181D] rounded-[8px] px-4 py-3 text-sm placeholder-[#686C78] outline-none transition-colors duration-150"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="project-type"
                  className="block text-xs font-bold text-[#16181D] mb-2"
                >
                  What are you looking for?
                </label>
                <select
                  id="project-type"
                  name="projectType"
                  value={formData.projectType}
                  onChange={(e) =>
                    setFormData({ ...formData, projectType: e.target.value })
                  }
                  className="w-full bg-[#FFFFFF] border border-[#9B958B] focus:border-[#2447E5] text-[#16181D] rounded-[8px] px-4 py-3 text-sm outline-none transition-colors duration-150 cursor-pointer"
                >
                  <option value="Webflow & CMS Development">
                    Webflow &amp; CMS Development
                  </option>
                  <option value="Sanity CMS & Dynamic Content">
                    Sanity CMS &amp; Dynamic Content
                  </option>
                  <option value="React / TypeScript Frontend">
                    React / TypeScript Frontend
                  </option>
                  <option value="Website Rebuild & Optimization">
                    Website Rebuild &amp; Optimization
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="project-details"
                  className="block text-xs font-bold text-[#16181D] mb-2"
                >
                  Project details &amp; timeline *
                </label>
                <textarea
                  id="project-details"
                  name="details"
                  required
                  aria-required="true"
                  aria-invalid={invalidFields.details || undefined}
                  aria-describedby={invalidFields.details ? "contact-form-error" : undefined}
                  rows={4}
                  value={formData.details}
                  onChange={(e) =>
                    setFormData({ ...formData, details: e.target.value })
                  }
                  placeholder="Share your goals, reference links, or target launch window..."
                  className="w-full bg-[#FFFFFF] border border-[#9B958B] focus:border-[#2447E5] text-[#16181D] rounded-[8px] px-4 py-3 text-sm placeholder-[#686C78] outline-none transition-colors duration-150 resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-[#2447E5] text-[#FAF8F4] py-3.5 text-sm font-bold transition-colors duration-200 hover:bg-[#1B38BD] min-h-[48px] cursor-pointer disabled:opacity-60 disabled:cursor-wait"
              >
                {submitting ? "Sending..." : "Send enquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
