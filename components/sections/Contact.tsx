"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import emailjs from "@emailjs/browser";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Siren,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/validation";
import { CONTACT_INFO, SERVICES } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

const inputClass =
  "w-full rounded-xl border border-white/15 bg-ink/60 px-4 py-3 text-sm text-white placeholder:text-muted/50 transition-colors focus:border-volt focus:outline-none focus:ring-1 focus:ring-volt/40";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(values: ContactFormValues) {
    setStatus("sending");
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "",
        { ...values },
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "" }
      );
      setStatus("sent");
      reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section-pad relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title="Tell us about your project"
          description="Send the form and an engineer — not a sales rep — will get back to you within one business day."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          {/* Form */}
          <Reveal className="lg:col-span-3">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="glass rounded-3xl p-7 md:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                    Name
                  </label>
                  <input id="name" placeholder="Your full name" className={inputClass} {...register("name")} />
                  {errors.name && <p className="mt-1.5 text-xs text-amber">{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="company" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                    Company
                  </label>
                  <input id="company" placeholder="Company name" className={inputClass} {...register("company")} />
                  {errors.company && <p className="mt-1.5 text-xs text-amber">{errors.company.message}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                    Phone
                  </label>
                  <input id="phone" type="tel" placeholder="+90 5xx xxx xx xx" className={inputClass} {...register("phone")} />
                  {errors.phone && <p className="mt-1.5 text-xs text-amber">{errors.phone.message}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                    Email
                  </label>
                  <input id="email" type="email" placeholder="you@company.com" className={inputClass} {...register("email")} />
                  {errors.email && <p className="mt-1.5 text-xs text-amber">{errors.email.message}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="service" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                    Service
                  </label>
                  <select id="service" className={cn(inputClass, "appearance-none")} defaultValue="" {...register("service")}>
                    <option value="" disabled>Select a service…</option>
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.title} className="bg-navy">
                        {s.title}
                      </option>
                    ))}
                  </select>
                  {errors.service && <p className="mt-1.5 text-xs text-amber">{errors.service.message}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Describe your facility, timeline and what you need…"
                    className={cn(inputClass, "resize-none")}
                    {...register("message")}
                  />
                  {errors.message && <p className="mt-1.5 text-xs text-amber">{errors.message.message}</p>}
                </div>
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-primary mt-7 w-full disabled:opacity-60 sm:w-auto"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Sending…
                  </>
                ) : status === "sent" ? (
                  <>
                    <CheckCircle2 size={16} /> Message sent
                  </>
                ) : (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </button>
              {status === "error" && (
                <p className="mt-3 text-sm text-amber">
                  Sending failed. Please try again or call us directly.
                </p>
              )}
              {status === "sent" && (
                <p className="mt-3 text-sm text-volt">
                  Thank you — an engineer will contact you within one business
                  day.
                </p>
              )}
            </form>
          </Reveal>

          {/* Info column */}
          <div className="space-y-5 lg:col-span-2">
            <Reveal delay={0.1}>
              <div className="glass rounded-2xl p-6">
                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Phone size={17} className="mt-0.5 shrink-0 text-volt" />
                    <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`} className="hover:text-volt">
                      {CONTACT_INFO.phone}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Siren size={17} className="mt-0.5 shrink-0 text-amber" />
                    <span>
                      Emergency 24/7:{" "}
                      <a href={`tel:${CONTACT_INFO.emergency.replace(/\s/g, "")}`} className="font-semibold text-amber hover:underline">
                        {CONTACT_INFO.emergency}
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail size={17} className="mt-0.5 shrink-0 text-volt" />
                    <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-volt">
                      {CONTACT_INFO.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin size={17} className="mt-0.5 shrink-0 text-volt" />
                    <span className="text-muted">{CONTACT_INFO.address}</span>
                  </li>
                </ul>
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsapp.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-display text-sm font-semibold text-ink transition-shadow hover:shadow-[0_0_28px_-6px_rgba(37,211,102,0.6)]"
                >
                  <MessageCircle size={17} /> Chat on WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="glass rounded-2xl p-6">
                <h3 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-widest text-amber">
                  <Clock size={15} /> Business Hours
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {CONTACT_INFO.hours.map((h) => (
                    <li key={h.days} className="flex justify-between gap-4">
                      <span className="text-muted">{h.days}</span>
                      <span className="font-medium">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              {/* Google Maps placeholder — replace src with a real embed URL */}
              <div className="glass grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl">
                <div className="text-center">
                  <MapPin size={28} className="mx-auto text-volt" />
                  <p className="mt-2 text-xs text-muted">
                    [ Google Maps embed placeholder ]
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
