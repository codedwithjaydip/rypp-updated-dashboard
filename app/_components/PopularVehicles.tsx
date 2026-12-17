"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import {
  ArrowRight,
  BadgeCheck,
  CircleCheck,
  ShieldCheck,
  Star,
} from "lucide-react"
import { vehiclesApi } from "../_lib/api/vehicles"
import type { Vehicle } from "../_lib/vehiclesData"
import { Container } from "./ui"

type Tab = "bike" | "scooter" | "car"

const tabs: { id: Tab | null; label: string }[] = [
  { id: null, label: "All Vehicles" },
  { id: "bike", label: "Bikes" },
  { id: "scooter", label: "Scooters" },
  { id: "car", label: "Cars" },
]

const categoryBadge: Record<Tab, string> = {
  bike: "Bike",
  scooter: "Scooter",
  car: "Car",
}

// Specs aur perks: gaadi ke naam se match hote hain. Asli jaankari ke hisaab se badlein.
const details: { match: string; specs: string[]; perk: string }[] = [
  {
    match: "classic 350",
    specs: ["349 cc", "Petrol", "2 Helmets"],
    perk: "Zero deposit • Instant pickup",
  },
  {
    match: "ntorq",
    specs: ["125 cc", "Automatic", "USB Charging"],
    perk: "Free helmet • Roadside assist",
  },
  {
    match: "jupiter",
    specs: ["125 cc", "Automatic", "33L Boot"],
    perk: "Zero deposit • Sanitized",
  },
  // iQube (electric). "i3" naam database mein ho to bhi match ho jayega
  {
    match: "iqube",
    specs: ["Electric", "Automatic", "USB Charging"],
    perk: "Free helmet • Roadside assist",
  },
  {
    match: "tvs i3",
    specs: ["Electric", "Automatic", "USB Charging"],
    perk: "Free helmet • Roadside assist",
  },
  {
    match: "thar",
    specs: ["Diesel", "4×4 Manual", "4 Seats"],
    perk: "Comprehensive insurance",
  },
]

const inr = new Intl.NumberFormat("en-IN")

export function PopularVehicles() {
  // null = "All Vehicles"
  const [tab, setTab] = useState<Tab | null>(null)
  const [vehicleList, setVehicleList] = useState<Vehicle[]>([])

  useEffect(() => {
    let isMounted = true
    vehiclesApi
      .getVehicles()
      .then((res) => {
        if (isMounted) setVehicleList(res.vehicles)
      })
      .catch((err) => {
        console.error(
          "[PopularVehicles] Failed to fetch vehicles from DB:",
          err,
        )
      })
    return () => {
      isMounted = false
    }
  }, [])

  const featured = vehicleList.filter((v) => v.featured)
  // All tab: ek line (4 cards); baaki "View All" par
  const shown = tab
    ? vehicleList.filter((v) => v.category === tab)
    : (featured.length ? featured : vehicleList).slice(0, 4)

  return (
    <section
      id="vehicles"
      className="bg-white pt-4 pb-10 lg:pt-10 lg:pb-19"
      aria-labelledby="popular-vehicles"
    >
      <Container>
        <div className="flex flex-wrap items-center gap-3">
          <h2
            id="popular-vehicles"
            className="relative -top-6 text-[28px] font-extrabold leading-tight tracking-tight text-ink sm:text-[36px]"
          >
            Popular Vehicles
          </h2>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Vehicle type"
            className="flex max-w-full gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1"
          >
            {tabs.map((t) => (
              <button
                key={t.label}
                type="button"
                aria-pressed={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`whitespace-nowrap rounded-lg px-4 py-1.5 text-xs font-medium transition ${
                  tab === t.id
                    ? "bg-white font-semibold text-ink shadow-sm"
                    : "text-ink/75 hover:text-brand"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <Link
            href="/vehicles"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
          >
            View All Vehicles <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((v) => {
            const info = details.find((d) =>
              v.name?.toLowerCase().includes(d.match),
            )
            return (
              <li
                key={v.id}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/5"
              >
                <Link
                  href={`/vehicles/${v.id}`}
                  className="relative block aspect-[8/5] overflow-hidden bg-slate-200"
                >
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-ink shadow-sm">
                    {categoryBadge[v.category]}
                  </span>
                  <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
                    <ShieldCheck className="size-3" aria-hidden /> Verified
                  </span>
                  <Image
                    src={
                      v.image && v.image.trim()
                        ? v.image.trim()
                        : "/images/photos/v-himalayan.jpg"
                    }
                    alt={v.name || "Vehicle"}
                    fill
                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold leading-snug text-ink transition hover:text-brand">
                      <Link href={`/vehicles/${v.id}`}>{v.name}</Link>
                    </h3>
                    <p className="flex shrink-0 items-center gap-1 text-xs text-muted">
                      <Star
                        className="size-3 fill-amber-400 text-amber-400"
                        aria-hidden
                      />
                      <b className="text-ink">{v.rating.toFixed(1)}</b> (
                      {v.reviews})
                    </p>
                  </div>

                  {info && (
                    <>
                      <p className="mt-2 flex flex-wrap items-center gap-x-2 text-xs text-muted">
                        {info.specs.map((s, i) => (
                          <span key={s} className="flex items-center gap-2">
                            {i > 0 && (
                              <span
                                className="size-1 rounded-full bg-slate-300"
                                aria-hidden
                              />
                            )}
                            {s}
                          </span>
                        ))}
                      </p>
                      <p className="mt-2 flex items-center gap-1.5 text-[11px] text-emerald-700">
                        <CircleCheck className="size-3 shrink-0" aria-hidden />{" "}
                        {info.perk}
                      </p>
                    </>
                  )}

                  <div className="mt-auto pt-5">
                    <div className="flex items-center justify-between gap-2 border-t border-line pt-4">
                      <p className="whitespace-nowrap text-xl font-extrabold text-ink">
                        ₹{inr.format(v.pricePerDay)}
                        <span className="text-xs font-normal text-muted">
                          {" "}
                          /day
                        </span>
                      </p>
                      <Link
                        href={`/vehicles/${v.id}`}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-dark"
                      >
                        Book Now
                        <ArrowRight className="size-3.5" aria-hidden />
                        <span className="sr-only"> {v.name}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
