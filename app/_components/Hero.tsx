"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type FormEvent,
  type ReactNode,
} from "react"
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Play,
} from "lucide-react"
import { images } from "../_lib/images"
import { TrustPeople, TrustShield, TrustSupport, TrustVehicles } from "./Icons"
import { useLocation } from "../_context/LocationContext"
import { Container } from "./ui"

// Add your real pickup areas here. Cities without an entry show just the city name.
const HUBS: Record<string, string[]> = {
  Bengaluru: ["Indiranagar"],
}

type Slide = {
  src: ComponentProps<typeof Image>["src"]
  alt: string
  caption?: string
}

// Hero slider. Put more photos in public/images/photos and add a line per photo, e.g.
//   { src: "/images/photos/hero2.png", alt: "Scooter rental in the city", caption: "Explore" },
// With two or more slides the banner slides automatically and shows arrows and dots.
const SLIDES: Slide[] = [
  {
    src: images.hero,
    alt: "Rider and car ready for a RYPP rental",
    caption: "Bike & Car Rentals Anywhere",
  },
]

const SLIDE_INTERVAL_MS = 5000

const boxClass =
  "flex h-12 w-full min-w-0 items-center gap-2.5 rounded-lg border border-line bg-white px-3.5 text-[14px] text-ink transition hover:border-brand/40 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand"

const selectClass =
  "h-full w-full min-w-0 cursor-pointer appearance-none truncate bg-transparent font-semibold focus:outline-none"

const inputClass =
  "h-11 w-full rounded-lg border border-line bg-white px-3 text-[13px] text-ink focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"

/** Current local time in the format datetime-local expects. */
function localNow() {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 16)
}

function formatShort(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  })
}

function ScooterIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[18px] shrink-0 text-brand"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="5" cy="17" r="2.5" />
      <circle cx="19" cy="17" r="2.5" />
      <path d="M7.5 17h8c0-3 1.5-4.500 3.500-5L16 5h-3M3 13c0-2 2-3 4-3h4l2 7" />
    </svg>
  )
}

function FieldTitle({ children }: { children: ReactNode }) {
  return (
    <span className="mb-2 block text-[13px] font-semibold text-ink">
      {children}
    </span>
  )
}

function HeroSlider() {
  const count = SLIDES.length
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [mounted, setMounted] = useState(false)
  const touchX = useRef<number | null>(null)

  // Triggers the slow zoom-out on the first image after load
  useEffect(() => {
    setMounted(true)
  }, [])

  // Auto-advance. The timer restarts after every change, so a manual click never causes a double jump.
  useEffect(() => {
    if (count < 2 || paused) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = setTimeout(
      () => setIndex((i) => (i + 1) % count),
      SLIDE_INTERVAL_MS,
    )
    return () => clearTimeout(id)
  }, [index, count, paused])

  const go = (n: number) => setIndex(((n % count) + count) % count)
  const caption = SLIDES[index]?.caption

  return (
    <div className="relative">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured rides"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          touchX.current = null
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
        }}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-line shadow-[0_28px_56px_-28px_rgba(15,23,42,0.4)] lg:aspect-auto lg:h-[480px]"
      >
        <div
          aria-live={paused ? "polite" : "off"}
          className="absolute inset-0 flex transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {SLIDES.map((s, i) => (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              className="relative h-full w-full shrink-0 overflow-hidden"
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                preload={i === 0}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className={`object-cover object-[70%_55%] transition-transform duration-[7000ms] ease-out motion-reduce:transition-none ${
                  mounted && i === index ? "scale-100" : "scale-110"
                }`}
              />
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
          {caption ? (
            <span className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-2 text-[12px] font-semibold text-ink shadow-sm backdrop-blur">
              <span className="size-1.5 rounded-full bg-brand" aria-hidden />
              {caption}
            </span>
          ) : (
            <span />
          )}

          {count > 1 && (
            <div className="pointer-events-auto flex items-center gap-1 rounded-full bg-white/90 p-1.5 shadow-sm backdrop-blur">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Previous slide"
                className="grid size-8 place-items-center rounded-full text-ink transition hover:bg-brand hover:text-white"
              >
                <ChevronLeft className="size-4" aria-hidden />
              </button>
              <div className="flex items-center">
                {SLIDES.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show slide ${i + 1}`}
                    aria-current={i === index}
                    className="group grid h-8 place-items-center px-1"
                  >
                    <span
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === index
                          ? "w-6 bg-brand"
                          : "w-1.5 bg-ink/25 group-hover:bg-ink/45"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Next slide"
                className="grid size-8 place-items-center rounded-full text-ink transition hover:bg-brand hover:text-white"
              >
                <ChevronRight className="size-4" aria-hidden />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  const router = useRouter()
  const { city, setCity, availableCities } = useLocation()
  const [type, setType] = useState("bikes-scooters")
  const [area, setArea] = useState("")
  const [pickup, setPickup] = useState("")
  const [dropoff, setDropoff] = useState("")
  const [datesOpen, setDatesOpen] = useState(false)
  const [error, setError] = useState("")
  const datesRef = useRef<HTMLDivElement>(null)

  // Close the date panel on outside click or Escape
  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (datesRef.current && !datesRef.current.contains(e.target as Node))
        setDatesOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setDatesOpen(false)
    }
    document.addEventListener("mousedown", onDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [])

  // A GPS-detected city may not be in the list, so keep it selectable.
  const cities = availableCities.includes(city)
    ? availableCities
    : [city, ...availableCities]
  const locations = cities.flatMap((c) =>
    (HUBS[c] ?? [""]).map((a) => ({
      city: c,
      area: a,
      label: a ? `${a}, ${c}` : c,
    })),
  )
  const selected =
    locations.find((l) => l.city === city && l.area === area) ??
    locations.find((l) => l.city === city)

  const dateLabel =
    pickup || dropoff
      ? `${pickup ? formatShort(pickup) : "Pickup"} – ${dropoff ? formatShort(dropoff) : "Drop-off"}`
      : "Pickup & Drop-off Date & Time"

  const trust = [
    { icon: TrustPeople, top: "Trusted by", bottom: "10K+ Riders" },
    { icon: TrustVehicles, top: "Wide Range", bottom: "of Vehicles" },
    { icon: TrustShield, top: "Safe & Secure", bottom: "Rentals" },
    { icon: TrustSupport, top: "24/7", bottom: "Support" },
  ]

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (pickup && dropoff && dropoff <= pickup) {
      setError("Drop-off must be after pickup.")
      setDatesOpen(true)
      return
    }
    const params = new URLSearchParams({ type, city })
    if (selected?.area) params.set("area", selected.area)
    if (pickup) params.set("pickup", pickup)
    if (dropoff) params.set("dropoff", dropoff)
    router.push(`/vehicles?${params.toString()}`)
  }

  return (
    // overflow-x-clip (not overflow-hidden) so the date panel is never cut off at the bottom
    <section className="relative overflow-x-clip bg-slate-50">
      {/* soft brand glow behind the photo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-[440px] rounded-full bg-brand/5 blur-3xl"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 pt-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-14">
          <div className="min-w-0">
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-muted sm:text-[13px]">
              <span className="h-0.5 w-8 rounded bg-brand" aria-hidden />
              Explore. Ride. Belong.
            </p>
            <h1 className="mt-5 text-[36px] font-bold leading-[1.12] tracking-tight text-ink sm:text-[48px] lg:text-[54px]">
              India&rsquo;s Next Gen
              <br />
              <span className="text-brand">
                Vehicle Rental
                <br />
                Platform
              </span>
            </h1>
            <p className="mt-6 max-w-[480px] text-[16px] leading-7 text-ink/80 sm:text-[17px] sm:leading-8">
              Bikes, Scooters and Cars for every journey.
              <br />
              Affordable. Flexible. Reliable.
            </p>

            <Link
              href="#how-it-works"
              className="group mt-8 inline-flex items-center gap-3 rounded-full border border-line bg-white py-2 pl-2 pr-5 shadow-sm transition hover:border-brand/40 hover:shadow-md"
            >
              <span className="grid size-9 place-items-center rounded-full bg-brand text-white transition group-hover:bg-brand-dark">
                <Play className="size-3.5 fill-white" aria-hidden />
              </span>
              <span className="text-[14px] font-medium leading-tight text-ink">
                Watch Video <span className="text-muted">2 min</span>
              </span>
            </Link>
          </div>

          <HeroSlider />
        </div>

        <form
          onSubmit={handleSearch}
          className="mb-10 mt-12 grid items-end gap-4 rounded-2xl border border-line bg-white p-5 shadow-[0_16px_40px_-20px_rgba(15,23,42,0.25)] sm:grid-cols-2 sm:p-6 lg:mb-14 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.4fr)_auto]"
        >
          <label className="block min-w-0">
            <FieldTitle>Vehicle Type</FieldTitle>
            <span className={boxClass}>
              <ScooterIcon />
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className={selectClass}
              >
                <option value="bikes-scooters">Bikes &amp; Scooters</option>
                <option value="cars">Cars</option>
              </select>
              <ChevronDown
                className="pointer-events-none size-4 shrink-0 text-muted"
                aria-hidden
              />
            </span>
          </label>

          <label className="block min-w-0">
            <FieldTitle>Pickup Location</FieldTitle>
            <span className={boxClass}>
              <MapPin className="size-[18px] shrink-0 text-brand" aria-hidden />
              <select
                value={selected?.label ?? city}
                onChange={(e) => {
                  const next = locations.find((l) => l.label === e.target.value)
                  if (!next) return
                  setArea(next.area)
                  setCity(next.city)
                }}
                className={selectClass}
              >
                {locations.map((l) => (
                  <option key={l.label} value={l.label}>
                    {l.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none size-4 shrink-0 text-muted"
                aria-hidden
              />
            </span>
          </label>

          <div className="relative min-w-0" ref={datesRef}>
            <FieldTitle>Dates</FieldTitle>
            <button
              type="button"
              onClick={() => setDatesOpen((v) => !v)}
              aria-expanded={datesOpen}
              className={`${boxClass} font-medium`}
              title={dateLabel}
            >
              <Calendar className="size-[18px] shrink-0" aria-hidden />
              <span className="truncate">{dateLabel}</span>
            </button>

            {datesOpen && (
              <div className="absolute left-0 top-full z-30 mt-2 w-72 space-y-3 rounded-xl border border-line bg-white p-4 shadow-2xl">
                <label className="block">
                  <FieldTitle>Pickup</FieldTitle>
                  <input
                    type="datetime-local"
                    value={pickup}
                    onFocus={(e) => (e.currentTarget.min = localNow())}
                    onChange={(e) => {
                      setPickup(e.target.value)
                      setError("")
                    }}
                    className={inputClass}
                  />
                </label>
                <label className="block">
                  <FieldTitle>Drop-off</FieldTitle>
                  <input
                    type="datetime-local"
                    value={dropoff}
                    onFocus={(e) =>
                      (e.currentTarget.min = pickup || localNow())
                    }
                    onChange={(e) => {
                      setDropoff(e.target.value)
                      setError("")
                    }}
                    className={inputClass}
                  />
                </label>
                {error && (
                  <p role="alert" className="text-xs font-semibold text-brand">
                    {error}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setDatesOpen(false)}
                  className="h-9 w-full rounded-lg bg-ink text-xs font-semibold text-white"
                >
                  Done
                </button>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand px-6 text-[14px] font-semibold text-white shadow-[0_10px_22px_-10px_rgba(228,32,44,0.8)] transition hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:col-span-2 lg:col-span-1"
          >
            Search Available Rides <ArrowRight className="size-4" aria-hidden />
          </button>
        </form>
      </Container>

      <div className="relative border-y border-line bg-white">
        <Container>
          <ul className="grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
            {trust.map(({ icon: Icon, top, bottom }) => (
              <li
                key={top}
                className="flex min-w-0 items-center gap-3.5 lg:justify-center lg:px-4"
              >
                {/* fixed square so the differently-proportioned glyphs render at one size */}
                <span className="grid size-10 shrink-0 place-items-center">
                  <Icon className="h-full max-w-full text-brand" />
                </span>
                <span className="min-w-0 text-[14px] font-medium leading-snug text-ink">
                  <span className="block">{top}</span>
                  <span className="block">{bottom}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  )
}
