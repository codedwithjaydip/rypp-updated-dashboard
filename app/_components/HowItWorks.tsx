import {
  ArrowRight,
  Check,
  Lock,
  MapPin,
  ShieldCheck,
  Star,
  Zap,
} from "lucide-react"
import type { ReactNode } from "react"
import { Container } from "./ui"

// public/ folder ke andar ka path ("public" likhne ki zarurat nahi)
const BIKE_IMAGE = "/images/mt15.png"
const PICKUP_IMAGE = "/images/pickup.png"

function VehiclePreview() {
  return (
    <div className="w-[68%] min-w-[160px] overflow-hidden rounded-lg border border-line bg-white shadow-lg shadow-black/5">
      <div className="relative h-[80px] bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BIKE_IMAGE}
          alt="Yamaha MT-15"
          className="size-full object-contain"
        />
        <span className="absolute right-1.5 top-1.5 rounded-full bg-slate-700 px-2 py-0.5 text-[8px] text-white">
          <b>₹499</b>/day
        </span>
      </div>
      <div className="p-2">
        <p className="text-[10px] font-bold text-ink">Yamaha MT-15</p>
        <p className="flex items-center gap-1 text-[8px] text-muted">
          <Star
            className="size-2.5 fill-amber-400 text-amber-400"
            aria-hidden
          />
          <b className="text-ink">4.9</b> (140+ rides)
        </p>
        <div className="mt-1 flex items-center justify-between">
          <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[8px] text-emerald-700">
            ● Available now
          </span>
          <span className="rounded border border-line px-2 py-0.5 text-[8px] font-medium text-ink">
            Select
          </span>
        </div>
      </div>
    </div>
  )
}

function DatePreview() {
  const box = "rounded-lg border border-line bg-white shadow-md shadow-black/5"
  return (
    <div className="w-full space-y-2 px-3 text-ink">
      <p className={`${box} flex items-center gap-2 px-3 py-2 text-[10px]`}>
        <MapPin className="size-3 text-muted" aria-hidden /> Indiranagar,
        Bengaluru
      </p>
      <div className={`${box} flex items-end justify-between gap-1 p-2`}>
        {[
          ["Pick-up:", "Today, 04:30 PM"],
          ["Drop-off:", "18 Dec, 10:00 AM"],
        ].map(([label, value], i) => (
          <div key={label} className="contents">
            {i === 1 && (
              <ArrowRight
                className="mb-1 size-3 shrink-0 text-muted"
                aria-hidden
              />
            )}
            <div>
              <p className="text-[9px] font-bold">{label}</p>
              <p className="mt-1 whitespace-nowrap rounded border border-line px-1.5 py-1 text-[8.5px]">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function PayPreview() {
  return (
    <div className="mx-3 w-full rounded-lg border border-line bg-white p-3 text-[10px] text-ink shadow-lg shadow-black/5">
      <p className="flex justify-between gap-2 font-bold">
        <span>Price Breakdown:</span>
        <span className="whitespace-nowrap">2 Days • ₹998</span>
      </p>
      <p className="mt-1.5 flex items-center gap-1 text-[9px] text-emerald-700">
        <ShieldCheck className="size-3" aria-hidden /> Zero Security Deposit
      </p>
      <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
        <span>
          <b>Payment:</b> UPI / Card
        </span>
        <Lock className="size-3 text-muted" aria-hidden />
      </div>
      <p className="ml-auto mt-2 w-fit rounded-md bg-ink px-3 py-1.5 text-[9px] font-semibold text-white">
        Pay Securely
      </p>
    </div>
  )
}

function TicketPreview() {
  return (
    <div className="w-[68%] min-w-[165px] self-end rounded-t-lg border border-b-0 border-line bg-white text-ink shadow-lg shadow-black/5">
      <div className="px-3 pb-2 pt-3">
        <p className="whitespace-nowrap text-[9px] font-bold text-emerald-700">
          Booking Confirmed • OTP: 4082
        </p>
        <p className="mt-1.5 text-[9px] font-bold">Vehicle: KA-03-ER-4521</p>
        <p className="mt-1.5 flex items-center gap-1 text-[9px] text-muted">
          <MapPin className="size-3" aria-hidden /> Indiranagar Hub
        </p>
      </div>
      <div className="relative border-t border-dashed border-line">
        <span className="absolute -left-1.5 -top-1.5 size-3 rounded-full border border-line bg-slate-50" />
        <span className="absolute -right-1.5 -top-1.5 size-3 rounded-full border border-line bg-slate-50" />
      </div>
      <div className="flex flex-col items-center py-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={PICKUP_IMAGE} alt="" className="h-12 w-auto object-contain" />
        <p className="mt-1.5 text-[9px] font-bold">Ready for pickup</p>
      </div>
    </div>
  )
}

const steps: {
  title: string
  text: string
  badge: string
  preview: ReactNode
}[] = [
  {
    title: "Choose Vehicle",
    text: "Browse bikes, scooters or cars as per your need.",
    badge: "500+ verified vehicles",
    preview: <VehiclePreview />,
  },
  {
    title: "Select Date & Location",
    text: "Pick your trip dates and preferred pickup hub.",
    badge: "Doorstep delivery available",
    preview: <DatePreview />,
  },
  {
    title: "Book & Pay",
    text: "Confirm your booking with secure, transparent payments.",
    badge: "No hidden charges",
    preview: <PayPreview />,
  },
  {
    title: "Ride & Enjoy",
    text: "Pick up your vehicle and start your journey.",
    badge: "24/7 Roadside Assistance",
    preview: <TicketPreview />,
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-slate-50 py-8 lg:py-10"
      aria-labelledby="how-heading"
    >
      <Container>
        <div className="text-center">
          <h2
            id="how-heading"
            className=" text-[28px] font-bold tracking-tight text-ink sm:text-[34px] lg:text-[40px]"
          >
            How It Works
          </h2>
          <p className="mx-auto mt-3 max-w-[640px] text-sm leading-relaxed text-muted sm:text-base">
            Get on the road in just a few simple steps.
            <br className="hidden sm:block" /> Browse, book, and ride with zero
            security deposits and verified vehicles.
          </p>
        </div>

        <ol className="mt-7 grid gap-6 sm:grid-cols-2 lg:mt-8 xl:grid-cols-4 xl:gap-8">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="relative flex flex-col rounded-2xl border border-line bg-white p-[22px] shadow-sm"
            >
              <span className="grid size-10 place-items-center rounded-lg bg-blush text-lg font-bold text-brand">
                0{i + 1}
              </span>
              <div
                className="mt-4 flex h-[164px] items-center justify-center overflow-hidden rounded-xl border border-line bg-slate-50"
                aria-hidden
              >
                {s.preview}
              </div>
              <h3 className="mt-5 text-lg font-bold text-ink">{s.title}</h3>
              <p className="mb-5 mt-2 text-sm leading-relaxed text-muted">
                {s.text}
              </p>
              <p className="mt-auto inline-flex w-fit items-center gap-2 rounded-full border border-line bg-slate-50 px-3 py-1.5 text-xs text-ink/80">
                <Check className="size-3.5 text-emerald-600" aria-hidden />{" "}
                {s.badge}
              </p>
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute -right-8 top-1/2 hidden w-8 items-center text-slate-300 xl:flex"
                >
                  <span className="flex-1 border-t-2 border-dashed border-current" />
                  <ArrowRight className="-ml-2 size-4" />
                </span>
              )}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
