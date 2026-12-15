"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react"
import {
  ArrowRight,
  BadgeCheck,
  Calendar,
  ChevronDown,
  IdCard,
  MapPin,
  Play,
  ShieldCheck,
  Wrench,
} from "lucide-react"
import { images } from "../_lib/images"
import { useLocation } from "../_context/LocationContext"
import { Container } from "./ui"

// Add your real pickup areas here. Cities without an entry show just the city name.
const HUBS: Record<string, string[]> = {
  Bengaluru: ["Indiranagar"],
}

const boxClass =
  "flex h-[42px] w-full min-w-0 items-center gap-2 rounded-lg border border-line bg-white px-2.5 text-[11.5px] font-semibold text-ink transition hover:border-brand/40 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand"

const selectClass =
  "h-full w-full min-w-0 cursor-pointer appearance-none truncate bg-transparent focus:outline-none"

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
      className="size-4 shrink-0 text-brand"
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
    <span className="mb-1.5 block text-xs font-semibold text-ink">
      {children}
    </span>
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

  // Check these against what the service actually offers before going live.
  const trust = [
    {
      icon: IdCard,
      title: "Instant Digital KYC",
      text: "Verify with Aadhaar & DL in 60s",
    },
    {
      icon: BadgeCheck,
      title: "Zero Hidden Charges",
      text: "Refundable deposit & clear fuel policy",
    },
    {
      icon: ShieldCheck,
      title: "Insured & GPS-Tracked",
      text: "Fully covered for complete peace of mind",
    },
    {
      icon: Wrench,
      title: "24/7 Roadside Assistance",
      text: `On-call support anywhere across ${city}`,
    },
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
    <section className="bg-slate-50">
      <Container>
        <div className="grid gap-10 py-8 lg:grid-cols-[1.45fr_1fr] lg:py-10">
          <div className="min-w-0">
            <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted sm:text-[14px]">
              Explore. Ride. Belong.
            </p>
            <h1 className="mt-4 text-[34px] font-extrabold leading-[1.14] tracking-tight text-ink sm:text-[50px]">
              India&rsquo;s Next Gen
              <br />
              <span className="text-brand">
                Vehicle Rental
                <br />
                Platform
              </span>
            </h1>
            <p className="mt-5 text-[15px] leading-7 text-ink/80 sm:text-[17px]">
              Bikes, Scooters and Cars for every journey.
              <br />
              Affordable. Flexible. Reliable.
            </p>

            <form
              onSubmit={handleSearch}
              className="mt-7 grid items-end gap-2.5 rounded-xl border border-line bg-white p-3.5 shadow-[0_14px_36px_-18px_rgba(15,23,42,0.28)] sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.38fr)_auto]"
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
                    className="pointer-events-none size-3.5 shrink-0"
                    aria-hidden
                  />
                </span>
              </label>

              <label className="block min-w-0">
                <FieldTitle>Pickup Location</FieldTitle>
                <span className={boxClass}>
                  <MapPin className="size-4 shrink-0 text-brand" aria-hidden />
                  <select
                    value={selected?.label ?? city}
                    onChange={(e) => {
                      const next = locations.find(
                        (l) => l.label === e.target.value,
                      )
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
                    className="pointer-events-none size-3.5 shrink-0"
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
                  <Calendar className="size-4 shrink-0" aria-hidden />
                  <span className="truncate">{dateLabel}</span>
                </button>

                {datesOpen && (
                  <div className="absolute left-0 top-full z-30 mt-2 w-64 space-y-3 rounded-xl border border-line bg-white p-4 shadow-2xl">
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
                      <p
                        role="alert"
                        className="text-xs font-semibold text-brand"
                      >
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
                className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand px-3.5 text-[12.5px] font-semibold text-white shadow-[0_10px_22px_-10px_rgba(228,32,44,0.8)] transition hover:bg-brand-dark"
              >
                Search Available Rides{" "}
                <ArrowRight className="size-4" aria-hidden />
              </button>
            </form>

            <Link
              href="#how-it-works"
              className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-muted transition hover:text-brand"
            >
              <Play className="size-4" strokeWidth={2.5} aria-hidden /> Watch
              Video 2 min
            </Link>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(15,23,42,0.35)] lg:aspect-auto lg:h-full lg:min-h-[440px]">
            <Image
              src={images.hero}
              alt="Rider and car ready for a RYPP rental"
              fill
              preload
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover object-[70%_55%]"
            />
          </div>
        </div>
      </Container>

      <div className="border-y border-line">
        <Container>
          <ul className="grid gap-6 py-7 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex min-w-0 items-center gap-3.5">
                <Icon
                  className="size-8 shrink-0 text-brand"
                  strokeWidth={1.75}
                  aria-hidden
                />
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-ink">
                    {title}
                  </span>
                  <span className="block text-[13px] leading-5 text-muted">
                    {text}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  )
}
