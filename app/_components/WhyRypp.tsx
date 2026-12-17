import Link from "next/link"
import {
  Bell,
  Bike,
  Headset,
  IndianRupee,
  MapPin,
  QrCode,
  ShieldCheck,
  Star,
  Zap,
} from "lucide-react"
import { PlayStoreIcon } from "./SocialIcons"
import { Container } from "./ui"

// DEMO numbers: live karne se pehle asli data se badlein ya hata dein
const RIDERS = "50,000+"
const APP_RATING = "4.8"
const DOWNLOADS = "100K+"

const reasons = [
  {
    icon: IndianRupee,
    title: "Transparent Pricing",
    text: "No security deposit, no hidden charges. Pay only for what you ride.",
    badge: "Zero deposit",
  },
  {
    icon: ShieldCheck,
    title: "Verified & Safe Fleet",
    text: "Every vehicle undergoes routine 40-point maintenance and safety audits.",
    badge: "100% inspected",
  },
  {
    icon: MapPin,
    title: "Pan India Presence",
    text: "Serving 50+ cities and hubs with convenient pickup and return.",
    badge: "50+ cities",
  },
  {
    icon: Headset,
    title: "24/7 On-Road Support",
    text: "Round-the-clock roadside assistance, breakdown support, and instant replacement.",
    badge: "Emergency help",
  },
]

const pins = [
  "left-[12%] top-[14%]",
  "right-[13%] top-[20%]",
  "left-[21%] top-[71%]",
]

function Phone() {
  return (
    <div
      className="h-[362px] w-[196px] shrink-0 rounded-[30px] border-[4px] border-slate-800 bg-white shadow-2xl"
      aria-hidden
    >
      <div className="flex h-full flex-col overflow-hidden rounded-[26px] text-ink">
        <div className="relative flex h-8 items-center justify-between px-4 text-[10px] font-bold">
          9:41
          <span className="absolute left-1/2 top-2 h-4 w-14 -translate-x-1/2 rounded-full bg-black" />
          <span className="h-2.5 w-1.5 rounded-[2px] bg-ink" />
        </div>
        <div className="flex items-center justify-between px-3 py-2 text-[10px]">
          <p className="flex items-center gap-1">
            <b>RYPP</b> • Bengaluru{" "}
            <MapPin className="size-3 fill-brand text-white" />
          </p>
          <Bell className="size-3" />
        </div>
        {/* simple map */}
        <div className="relative flex-1 bg-slate-100 [background-image:linear-gradient(96deg,transparent_48%,#fff_48%,#fff_52%,transparent_52%),linear-gradient(174deg,transparent_47%,#fff_47%,#fff_53%,transparent_53%)] [background-size:58px_52px]">
          {pins.map((p) => (
            <span
              key={p}
              className={`absolute ${p} grid size-6 place-items-center rounded-full bg-white shadow-md`}
            >
              <Bike className="size-3.5 text-brand" />
            </span>
          ))}
          <span className="absolute right-[13%] top-[66%] grid size-7 place-items-center rounded-full bg-brand shadow-md">
            <Bike className="size-4 text-white" />
          </span>
          <span className="absolute left-1/2 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand shadow-[0_0_0_8px_rgba(225,29,46,0.18)]" />
        </div>
        <div className="p-2.5">
          <div className="flex items-center gap-2">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-slate-100">
              <Bike className="size-5" />
            </span>
            <p className="min-w-0 flex-1 text-[9px] leading-snug text-muted">
              <b className="block whitespace-nowrap text-[10px] text-ink">
                Yamaha MT-15
              </b>
              0.4 km away • 4.9★
            </p>
            <p className="text-right text-[9px] text-muted">
              <b className="block text-[11px] text-ink">₹499</b>/day
            </p>
          </div>
          <p className="mt-2 rounded-lg bg-brand py-2 text-center text-[10px] font-semibold text-white">
            Book Now
          </p>
        </div>
      </div>
    </div>
  )
}

export function WhyRypp() {
  return (
    <section className="bg-slate-50 py-10 lg:py-14" aria-labelledby="why-rypp">
      <Container>
        <div className="grid items-stretch gap-8 lg:grid-cols-[1.43fr_1fr]">
          <div className="flex flex-col">
            <p className="flex flex-wrap items-center gap-3 text-xs text-ink">
              <span className="flex gap-1" aria-label="5 stars">
                {[0, 1, 2, 3, 4].map((n) => (
                  <Star
                    key={n}
                    className="size-3 fill-brand text-brand"
                    aria-hidden
                  />
                ))}
              </span>
              <span className="border-l border-line pl-3">
                Trusted by <b>{RIDERS}</b> riders across India
              </span>
            </p>
            <h2
              id="why-rypp"
              className="mt-4 text-[30px] font-extrabold tracking-tight text-ink sm:text-[40px]"
            >
              Why RYPP?
            </h2>
            <p className="mt-2 max-w-[480px] text-sm leading-relaxed text-muted">
              More than just rentals — a better way to move. Transparent
              pricing, verified vehicles, and round-the-clock support across
              India.
            </p>

            <ul className="mt-6 grid flex-1 gap-4 sm:grid-cols-2">
              {reasons.map(({ icon: Icon, title, text, badge }) => (
                <li
                  key={title}
                  className="rounded-2xl border border-line bg-white p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-blush">
                      <Icon className="size-4 text-brand" aria-hidden />
                    </span>
                    <span className="text-[11px] text-muted">{badge}</span>
                  </div>
                  <h3 className="mt-4 text-[15px] font-bold text-ink">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                    {text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* dark app card */}
          <div className="flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#121318] bg-[radial-gradient(circle_at_100%_0%,rgba(225,29,46,0.28),transparent_45%)] p-6 text-white sm:flex-row lg:max-[1179px]:flex-col">
            <div className="w-full max-w-[200px]">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-rose-400">
                <Zap className="size-3 fill-current" aria-hidden /> RYPP Mobile
                App
              </p>
              <h3 className="mt-4 text-2xl font-bold leading-tight">
                Download
                <br />
                the RYPP App
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-white/80">
                Book, manage, and extend your rides instantly on the go.
              </p>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-white/60">
                <Star
                  className="size-3 fill-amber-400 text-amber-400"
                  aria-hidden
                />
                <b className="text-white">{APP_RATING}</b> • {DOWNLOADS}{" "}
                Downloads
              </p>

              <div className="mt-4 space-y-2.5">
                <Link
                  href="#contact"
                  className="flex items-center gap-3 rounded-xl bg-white px-4 py-2.5 text-black transition hover:bg-white/90"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://cdn.simpleicons.org/apple/000000"
                    alt=""
                    className="size-4"
                  />
                  <span className="text-[9px] leading-tight">
                    Download on the
                    <span className="block text-xs font-bold">App Store</span>
                  </span>
                </Link>
                <Link
                  href="#contact"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 px-4 py-2.5 transition hover:bg-white/15"
                >
                  <PlayStoreIcon className="size-4" />
                  <span className="text-[9px] leading-tight">
                    GET IT ON
                    <span className="block text-xs font-bold">Google Play</span>
                  </span>
                </Link>
              </div>

              {/* asli QR code banne par is icon ki jagah uski image lagayein */}
              <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-2.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-white text-black">
                  <QrCode className="size-7" aria-hidden />
                </span>
                <p className="text-[11px] leading-snug text-white/60">
                  <b className="block text-white">Scan to download</b>iOS &amp;
                  Android
                </p>
              </div>
            </div>
            <Phone />
          </div>
        </div>
      </Container>
    </section>
  )
}
