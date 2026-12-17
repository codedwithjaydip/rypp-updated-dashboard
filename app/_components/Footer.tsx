"use client"

import Link from "next/link"
import { useState, type FormEvent } from "react"
import { ArrowRight, Landmark, Lock, Mail, MapPin, Phone } from "lucide-react"
import { Logo } from "./Logo"
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  XIcon,
  YoutubeIcon,
} from "./SocialIcons"
import { Container } from "./ui"

const quick = [
  { label: "Home", href: "/" },
  { label: "Vehicles", href: "/#vehicles" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About RYPP", href: "/about" },
  { label: "Careers", href: "/#contact" },
  { label: "Contact Us", href: "/#contact" },
  { label: "Fleet Locations", href: "/#vehicles" },
]
const support = [
  "Help Center",
  "Booking Guide",
  "Cancellation & Refund",
  "Terms & Conditions",
  "Privacy Policy",
  "Safety Guidelines",
  "FAQ",
]
const socials = [
  { label: "LinkedIn", Icon: LinkedinIcon },
  { label: "Instagram", Icon: InstagramIcon },
  { label: "X", Icon: XIcon },
  { label: "Facebook", Icon: FacebookIcon },
  { label: "YouTube", Icon: YoutubeIcon },
]
// Official store badges. Google wali PNG mein andar khaali padding hai, isliye bada size + negative margin
const stores = [
  {
    alt: "Download on the App Store",
    src: "https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us",
    className: "h-10 w-auto",
  },
  {
    alt: "Get it on Google Play",
    src: "https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png",
    className: "-m-2.5 h-[60px] w-auto",
  },
]
// Payment logos. Koi load na ho to alt text (naam) dikhega
const payments = [
  {
    name: "UPI",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/UPI-Logo-vector.svg",
  },
  { name: "VISA", src: "https://cdn.simpleicons.org/visa/white" },
  { name: "Mastercard", src: "https://cdn.simpleicons.org/mastercard/cbd5e1" },
  {
    name: "RuPay",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/RuPay.svg",
  },
]

const linkClass = "text-[12px] text-white/75 transition hover:text-white"

function ColTitle({ children }: { children: string }) {
  return (
    <h3 className="text-[13px] font-semibold text-white">
      {children}
      <span
        className="mt-1.5 block h-0.5 w-6 rounded-full bg-brand"
        aria-hidden
      />
    </h3>
  )
}

export function Footer() {
  const [done, setDone] = useState(false)

  function subscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setDone(true)
    e.currentTarget.reset()
  }

  return (
    <footer id="contact" className="bg-ink text-white">
      <Container>
        {/* phones: 2 cols; tablets: 3 cols; desktop: 5 cols */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-white/10 py-10 sm:grid-cols-3 lg:grid-cols-[1.4fr_0.9fr_1fr_1.1fr_1.45fr] lg:gap-8 lg:py-12">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Logo light />
            <p className="mt-4 max-w-[240px] text-[12px] leading-relaxed text-white/70">
              India&rsquo;s most trusted smart vehicle rental platform. Book
              verified bikes, scooters, and cars with zero hidden costs.
            </p>

            <ul className="mt-5 flex gap-2.5">
              {socials.map(({ label, Icon }) => (
                <li key={label}>
                  <Link
                    href="#contact"
                    aria-label={label}
                    className="grid size-8 place-items-center rounded-full border border-brand/40 bg-brand/10 text-white transition hover:border-brand hover:bg-brand"
                  >
                    <Icon className="size-3.5" />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Badges: sirf tabhi rakhein jab ye sach ho */}
            <div className="mt-5 flex max-w-[240px] items-center gap-5 border-t border-white/10 pt-4">
              <div className="flex items-center gap-2">
                <span
                  className="relative block h-4 w-6 overflow-hidden rounded-[2px]"
                  aria-hidden
                >
                  <span className="block h-1/3 bg-[#FF9933]" />
                  <span className="block h-1/3 bg-white" />
                  <span className="block h-1/3 bg-[#138808]" />
                  <span className="absolute left-1/2 top-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#000080]" />
                </span>
                <p className="text-[10px] leading-tight text-white/60">
                  <span className="block font-semibold text-white">Govt.</span>
                  Recognized Startup
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="size-4 text-white/80" aria-hidden />
                <p className="text-[10px] leading-tight text-white/60">
                  <span className="block font-semibold text-white">
                    ISO 27001
                  </span>
                  Certified
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Quick links">
            <ColTitle>Quick Links</ColTitle>
            <ul className="mt-4 space-y-3">
              {quick.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support */}
          <nav aria-label="Support">
            <ColTitle>Support</ColTitle>
            <ul className="mt-4 space-y-3">
              {support.map((l) => (
                <li key={l}>
                  <Link href="#contact" className={linkClass}>
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Get in Touch */}
          <div className="col-span-2 sm:col-span-1">
            <ColTitle>Get in Touch</ColTitle>
            <ul className="mt-4 space-y-4 text-[12px] text-white/85">
              <li className="flex gap-3">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-brand"
                  aria-hidden
                />
                <div>
                  <a href="tel:+919876543210" className="hover:text-white">
                    +91 98765 43210
                  </a>
                  <p className="mt-0.5 text-[11px] text-white/55">
                    Mon-Sun, 24/7 Support
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-brand"
                  aria-hidden
                />
                <a href="mailto:support@rypp.in" className="hover:text-white">
                  support@rypp.in
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-brand"
                  aria-hidden
                />
                <div>
                  <p>
                    HSR Layout, Bengaluru,
                    <br />
                    Karnataka, India
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter + App */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <ColTitle>Subscribe to our newsletter</ColTitle>
            <p className="mt-4 text-[12px] leading-relaxed text-white/70">
              Get exclusive offers, weekend deals &amp; ride credits.
            </p>
            <form
              onSubmit={subscribe}
              className="mt-3 flex max-w-md items-center gap-2 rounded-full border border-white/20 bg-white/5 p-1 pl-3 focus-within:border-brand lg:max-w-none"
            >
              <Mail className="size-3.5 shrink-0 text-white/50" aria-hidden />
              <label htmlFor="newsletter" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter"
                type="email"
                required
                placeholder="Enter your email address"
                className="min-w-0 flex-1 bg-transparent text-[11px] text-white placeholder:text-white/50 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand px-3.5 py-2 text-[11px] font-semibold shadow-lg shadow-brand/40 transition hover:bg-brand-dark"
              >
                Subscribe
                <ArrowRight className="size-3" aria-hidden />
              </button>
            </form>
            <p
              role="status"
              className="mt-1.5 min-h-4 text-[11px] text-white/80"
            >
              {done ? "Thanks for subscribing!" : ""}
            </p>

            <h4 className="mt-2 text-[12px] font-semibold text-white">
              Download RYPP App
            </h4>
            <div className="mt-2.5 flex flex-wrap items-center gap-3">
              {stores.map(({ alt, src, className }) => (
                <Link
                  key={alt}
                  href="#contact"
                  className="transition hover:opacity-80"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={alt} className={className} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-4 py-5 text-[11px] text-white/60 lg:grid lg:grid-cols-3">
          <p className="lg:justify-self-start">
            &copy; 2026 RYPP Mobility Pvt. Ltd. All Rights Reserved.
          </p>

          <div className="flex flex-col items-center gap-2">
            <ul
              className="flex flex-wrap justify-center gap-2"
              aria-label="Payment methods"
            >
              {payments.map(({ name, src }) => (
                <li
                  key={name}
                  className="grid h-[22px] w-[34px] place-items-center rounded-[3px] bg-[#252b3b] px-1"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={name}
                    className={`max-w-full text-[8px] font-bold brightness-0 invert opacity-80 ${
                      name === "VISA" || name === "Mastercard"
                        ? "h-5"
                        : "max-h-3"
                    }`}
                  />
                </li>
              ))}
              <li className="flex h-[22px] w-[34px] flex-col items-center justify-center rounded-[3px] bg-[#252b3b] text-[5px] font-semibold leading-none text-white/80">
                <Landmark className="mb-0.5 size-2.5" aria-hidden />
                NetBanking
              </li>
            </ul>
            <p className="flex items-center gap-1.5">
              <Lock className="size-3" aria-hidden />
              Secure Payments
            </p>
          </div>

          <div className="flex flex-col items-center gap-1 lg:items-end lg:justify-self-end">
            <Link
              href="/api-tester"
              className="inline-flex items-center gap-1.5 font-medium text-emerald-400 hover:underline"
            >
              <span className="size-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]" />
              API Integration Console (5 Endpoints)
            </Link>
            <p>Ride Your Way. Explore More.</p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
