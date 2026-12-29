import {
  Phone,
  Headphones,
  MapPin,
  Mail,
  Globe,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
} from "lucide-react";
import { buildWhatsAppBookingUrl } from "../utils/whatsapp";

const PHONE_DISPLAY = "+91 98765 43210"; // Replace with client's real number
const PHONE_RAW = "919876543210";        // Replace with client's real number (no + or spaces)
const EMAIL = "contact@cleanerbuddy.in"; // Replace with client's real email
const WEBSITE = "cleanerbuddy.in";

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
              {[
                { icon: Facebook, label: "Facebook", href: "#" },
                { icon: Instagram, label: "Instagram", href: "#" },
                { icon: Youtube, label: "YouTube", href: "#" },
                { icon: Linkedin, label: "LinkedIn", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 text-white transition hover:bg-white/25"
                >
                  <Icon className="h-4 w-4" />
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

          {/* Column 2: Doorstep Services (No Home Cleaning) */}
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
                <a href="#faq" className="transition hover:text-white hover:underline">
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