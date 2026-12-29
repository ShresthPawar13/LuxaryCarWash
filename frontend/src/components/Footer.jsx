import {
  Phone,
  Headphones,
  MapPin,
  Mail,
  Globe,
} from "lucide-react";
import { buildWhatsAppBookingUrl } from "../utils/whatsapp";

const PHONE_DISPLAY = "+91 98765 43210"; // Replace with client's real number
const PHONE_RAW = "919876543210";        // Replace with client's real number (no + or spaces)
const EMAIL = "contact@cleanerbuddy.in"; // Replace with client's real email
const WEBSITE = "cleanerbuddy.in";

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "#",
    svg: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    svg: (
      <svg className="h-4 w-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.75" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    svg: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2C2 9 2 12 2 12s0 3 .4 4.8a2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2c.4-1.8.4-4.8.4-4.8s0-3-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    svg: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.9 8.6a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM5.4 10h3v9.2h-3V10Zm5 0h2.9v1.3h.1c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.7 2 3.7 4.7v4.8h-3v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2v4.3h-3V10Z" />
      </svg>
    ),
  },
];

export default function Footer({ onOpenCart }) {
  return (
    <footer className="relative bg-gradient-to-br from-[#064e4b] via-[#0b4f56] to-[#0b2d6b] text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo, Tagline, Call/WhatsApp CTAs & Social Icons */}
          <div className="space-y-4">
            <div className="inline-block rounded-xl bg-white px-4 py-2.5 shadow-md">
              <img
                src="/images/CleanerBuddy.jpeg"
                alt="CleanerBuddy - Professional Cleaning Services"
                className="h-10 w-auto object-contain"
              />
            </div>

            <h3 className="text-base font-extrabold leading-snug text-white">
              Your Trusted Doorstep Cleaning Partner
            </h3>
            <p className="text-sm leading-relaxed text-slate-200/90">
              Doorstep car wash, bike wash, and rooftop solar panel cleaning across
              Pune &amp; PCMC, delivered by in-house trained crews.
            </p>

            {/* Side-by-side Call & WhatsApp buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={`tel:+${PHONE_RAW}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2.5 text-xs font-extrabold text-[#064e4b] shadow transition hover:bg-slate-100"
              >
                <Phone className="h-3.5 w-3.5" />
                Call {PHONE_DISPLAY.replace("+91 ", "")}
              </a>
              <a
                href={buildWhatsAppBookingUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-4 py-2.5 text-xs font-extrabold text-white shadow transition hover:bg-[#1fb858]"
              >
                WhatsApp
              </a>
            </div>

            {/* Social Media Square Icons */}
            <div className="flex items-center gap-2 pt-1">
              {SOCIAL_LINKS.map(({ label, href, svg }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 text-white transition hover:bg-white/25"
                >
                  {svg}
                </a>
              ))}
              <a
                href="#"
                aria-label="Google Business"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 text-sm font-extrabold text-white transition hover:bg-white/25"
              >
                G
              </a>
            </div>
          </div>

          {/* Column 2: Doorstep Services */}
          <div>
            <h4 className="mb-4 text-sm font-extrabold tracking-wide text-white">
              Doorstep Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-200/90">
              <li>
                <a href="#packages" className="transition hover:text-white hover:underline">
                  All Car Wash (₹400)
                </a>
              </li>
              <li>
                <a href="#packages" className="transition hover:text-white hover:underline">
                  All Bike Wash (₹89)
                </a>
              </li>
              <li>
                <a href="#packages" className="transition hover:text-white hover:underline">
                  Solar Panel Cleaning (₹999)
                </a>
              </li>
              <li>
                <a href="#packages" className="transition hover:text-white hover:underline">
                  Exterior Foam Wash
                </a>
              </li>
              <li>
                <a href="#packages" className="transition hover:text-white hover:underline">
                  Interior Vacuum &amp; Polish
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-extrabold tracking-wide text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-200/90">
              <li>
                <a href="#about" className="transition hover:text-white hover:underline">
                  About Us
                </a>
              </li>
              <li>
                <a href="#workflow" className="transition hover:text-white hover:underline">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#faqs" className="transition hover:text-white hover:underline">
                  FAQs
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppBookingUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white hover:underline"
                >
                  Contact
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="cursor-pointer transition hover:text-white hover:underline"
                >
                  Book Now
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Embedded Google Map */}
          <div>
            <h4 className="mb-4 text-sm font-extrabold tracking-wide text-white">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-slate-200/90">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <span>
                  <strong className="text-white">Bookings &amp; Callback:</strong>{" "}
                  <a href={`tel:+${PHONE_RAW}`} className="hover:underline">
                    {PHONE_DISPLAY}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Headphones className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <span>
                  <strong className="text-white">Support Desk:</strong>{" "}
                  <a href={`tel:+${PHONE_RAW}`} className="hover:underline">
                    {PHONE_DISPLAY}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <span>
                  <strong className="text-white">Service Area:</strong> Pune &amp; PCMC,
                  Maharashtra
                </span>
              </li>
            </ul>

            {/* Embedded Google Map */}
            <div className="mt-3 overflow-hidden rounded-xl border border-white/20 shadow-md">
              <iframe
                title="CleanerBuddy Pune Service Area"
                src="https://www.google.com/maps?q=Pune,Maharashtra&output=embed"
                className="h-28 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href="https://maps.google.com/?q=Pune,Maharashtra"
              target="_blank"
              rel="noreferrer"
              className="mt-1.5 inline-block text-xs font-semibold text-emerald-200 underline hover:text-white"
            >
              Open on Google Maps
            </a>

            <ul className="mt-3 space-y-2 text-sm text-slate-200/90">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-emerald-300" />
                <a href={`mailto:${EMAIL}`} className="hover:underline">
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-emerald-300" />
                <span>{WEBSITE}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/15 bg-black/15 py-5 text-center text-xs text-slate-200/90">
        <p>© 2026 CleanerBuddy. All rights reserved.</p>
        <p className="mt-1">
          <a href="#" className="hover:underline">
            Privacy Policy
          </a>{" "}
          ·{" "}
          <a href="#" className="hover:underline">
            Terms &amp; Conditions
          </a>
        </p>
      </div>
    </footer>
  );
}