import type { Metadata } from "next"
import Link from "next/link"
import React from "react"
import {
  QrCode,
  ClipboardCheck,
  Camera,
  ScanSearch,
  FileText,
  Ruler,
  Gavel,
  Boxes,
  ExternalLink,
  ArrowRight,
  type LucideIcon,
} from "lucide-react"
import SectionHeader from "@/components/SectionHeader"
import { Button } from "@/components/animate-ui/components/buttons/button"
import { BrowserFrame, PhoneFrame } from "../_components/DeviceFrames"
import gridChecks from "@/assets/showcase/gridtrace/desktop-01-checks.webp"
import gridAnalytics from "@/assets/showcase/gridtrace/desktop-02-analytics.webp"
import gridSap from "@/assets/showcase/gridtrace/desktop-03-sap.webp"
import gridPhoneHome from "@/assets/showcase/gridtrace/phone-01-home.webp"
import gridPhoneScan from "@/assets/showcase/gridtrace/phone-02-scan.webp"
import gridPhonePhoto from "@/assets/showcase/gridtrace/phone-03-photo.webp"
import gridPhoneMeasure from "@/assets/showcase/gridtrace/phone-04-measure.webp"
import gridPhoneAi from "@/assets/showcase/gridtrace/phone-05-ai.webp"
import gridPhoneDecision from "@/assets/showcase/gridtrace/phone-06-decision.webp"
import gridPhoneChain from "@/assets/showcase/gridtrace/phone-07-chain.webp"

const PHONE_SHOTS = [
  { src: gridPhoneHome, alt: "Cerulea GridTrace phone app home", cap: "Home, the day's deliveries" },
  { src: gridPhoneScan, alt: "Cerulea GridTrace scan challan QR", cap: "Scan the challan QR" },
  { src: gridPhonePhoto, alt: "Cerulea GridTrace photograph the item", cap: "Photograph each item" },
  { src: gridPhoneMeasure, alt: "Cerulea GridTrace item on the measuring sheet", cap: "On the measuring sheet" },
  { src: gridPhoneAi, alt: "Cerulea GridTrace AI defect finding", cap: "Cerulea Intelligence finds a defect" },
  { src: gridPhoneDecision, alt: "Cerulea GridTrace signed decision", cap: "Decision, signed on chain" },
  { src: gridPhoneChain, alt: "Cerulea GridTrace blockchain record", cap: "The blockchain record" },
]

export const metadata: Metadata = {
  title: "Cerulea GridTrace, Built on Cerulea",
  description:
    "Cerulea GridTrace is incoming material inspection for the stores of power utilities, built on Cerulea. From the supplier to SAP stock in eight steps, every picture, reading and document sealed on the GridTrace Blockchain.",
}

// Shared eyebrow, matches the dashed sharp-corner badge used site-wide.
// GridTrace uses the amber accent (chart-1).
function Eyebrow({
  children,
  variant = "muted",
}: {
  children: React.ReactNode
  variant?: "muted" | "accent" | "onDark"
}) {
  const styles =
    variant === "accent"
      ? "border-chart-1/30 bg-chart-1/10 text-chart-1"
      : variant === "onDark"
        ? "border-background/20 bg-background/5 text-chart-1"
        : "border-primary/25 bg-primary/10 text-foreground/75"
  return (
    <div
      className={`mx-auto mb-5 inline-flex items-center gap-2 rounded-full border px-5 py-2 font-mono text-sm font-semibold tracking-[0.15em] uppercase ${styles}`}
    >
      <span className="size-1.5 rounded-full bg-current opacity-70" />
      {children}
    </div>
  )
}

const GRIDTRACE_URL = "https://gridtrace.cerulea.io"

export default function GridTraceShowcasePage() {
  return (
    <main>
      {/* 1. HERO */}
      <section className="bg-card">
        <SectionHeader
          segments={[{ label: "Built on Cerulea" }, { label: "Power Utilities" }]}
          headline1="Cerulea GridTrace"
          description="**Prove what the store received.** Cerulea GridTrace is incoming material inspection for the stores of power utilities. It takes each delivery from the supplier to SAP stock in eight steps. IoT devices capture the pictures and the readings, Cerulea Intelligence checks each picture against the technical specification, and the GridTrace Blockchain seals every picture, reading and document. A smart contract decides, and two officers sign."
          node={
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href={GRIDTRACE_URL} target="_blank" rel="noopener noreferrer">
                <Button variant="default">
                  Visit Cerulea GridTrace
                  <ExternalLink />
                </Button>
              </Link>
              <Button link="/company/contact" variant="outline">
                Request Sandbox Demo
                <ArrowRight />
              </Button>
            </div>
          }
        />
        <div className="mx-auto max-w-5xl px-6 pb-10">
          <BrowserFrame
            src={gridChecks}
            alt="Cerulea GridTrace desktop app, delivery checks and pictures"
            url="gridtrace.cerulea.io"
            caption="The supervisor's desktop app, every check and picture on one record"
            priority
          />
        </div>
      </section>

      {/* 2. AT A GLANCE */}
      <section data-aos="fade-up" data-aos-duration="600" className="mt-10 pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow variant="accent">At a Glance</Eyebrow>
          <h2 className="ff-title text-3xl font-bold text-foreground md:text-[40px]">
            One delivery. Eight steps. One record.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Every delivery follows the same eight steps at every store. The
            evidence, the decision and the signatures stay together on one record.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 px-6 sm:grid-cols-2 lg:grid-cols-3">
          {GLANCE.map((g) => (
            <div
              key={g.title}
              className="rounded-xl border border-border bg-card p-6"
            >
              <p className="ff-title text-2xl font-extrabold text-chart-1">
                {g.stat}
              </p>
              <h3 className="mt-2 text-base font-semibold text-foreground">
                {g.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {g.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. THE PROBLEM */}
      <section data-aos="fade-up" data-aos-duration="600" className="mt-10 bg-card">
        <div className="pt-10">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>The Problem</Eyebrow>
            <h2 className="ff-title text-3xl font-bold text-foreground md:text-[40px]">
              The inspection leaves no evidence behind.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              A utility store receives thousands of items against long technical
              specifications. Each gap below lets defective material reach the
              network. Cerulea GridTrace closes each gap.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROBLEMS.map((p, i) => (
              <div key={p.title} className="p-2">
                <p className="font-mono text-2xl text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}.
                </p>
                <h3 className="mt-2 text-xl font-semibold text-foreground">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INSPECTION FLOW */}
      <section data-aos="fade-up" data-aos-duration="600" className="mt-10 pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow variant="accent">Inspection Flow</Eyebrow>
          <h2 className="ff-title text-3xl font-bold text-foreground md:text-[40px]">
            Every actor. Every step. One record.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Every step follows the same shape: capture, seal, check, decide, sign,
            release. One delivery moves through eight ordered steps, from
            registration by the supplier to release into SAP stock.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((stage) => (
            <div
              key={stage.step}
              className="relative overflow-hidden rounded-xl border border-border bg-card p-6"
            >
              <span className="absolute inset-x-0 top-0 h-0.5 bg-chart-1" />
              <p className="font-mono text-[11px] font-bold tracking-widest text-chart-1 uppercase">
                Stage {stage.step}
              </p>
              <h3 className="mt-2 text-base font-semibold text-foreground">
                {stage.label}
              </h3>
              <p className="mt-1 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                {stage.actor}
              </p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-3xl px-6 text-center text-sm leading-relaxed text-muted-foreground">
          The decision has three outcomes. Accept: SAP releases the material into
          stock. Hold: SAP keeps the material apart until the officers settle the
          open point. Reject: SAP records the return, and the rejection registry
          shows the rejection to every store.
        </p>
      </section>

      {/* 5. KEY FEATURES */}
      <section data-aos="fade-up" data-aos-duration="600" className="mt-10 bg-card">
        <div className="pt-10">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Platform Features</Eyebrow>
            <h2 className="ff-title text-3xl font-bold text-foreground md:text-[40px]">
              Built for every actor at the store.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-px bg-border md:grid-cols-2">
            {FEATURES.map((f) => {
              const Icon = f.icon
              return (
                <div key={f.title} className="bg-card p-8">
                  <div className="flex size-12 items-center justify-center rounded-md border border-chart-1/10 bg-background text-chart-1">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {f.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5b. PRODUCT TOUR */}
      <section data-aos="fade-up" data-aos-duration="600" className="mt-10 pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow variant="accent">See It In Action</Eyebrow>
          <h2 className="ff-title text-3xl font-bold text-foreground md:text-[40px]">
            Inside Cerulea GridTrace.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            The phone app runs the inspection on the store floor. The desktop app
            gives supervisors and auditors the full record.
          </p>
        </div>

        {/* Phone app */}
        <div className="mx-auto mt-12 max-w-6xl px-6">
          <p className="text-center font-mono text-[11px] font-bold tracking-widest text-chart-1 uppercase">
            The phone app, at the gate
          </p>
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {PHONE_SHOTS.map((p) => (
              <PhoneFrame key={p.cap} src={p.src} alt={p.alt} caption={p.cap} />
            ))}
          </div>
        </div>

        {/* Desktop app */}
        <div className="mx-auto mt-16 max-w-6xl px-6">
          <p className="text-center font-mono text-[11px] font-bold tracking-widest text-chart-1 uppercase">
            The desktop app, for supervisors
          </p>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <BrowserFrame
              src={gridAnalytics}
              alt="Cerulea GridTrace desktop analytics"
              url="gridtrace.cerulea.io"
              caption="Analytics, defects and suppliers over time"
            />
            <BrowserFrame
              src={gridSap}
              alt="Cerulea GridTrace SAP documents"
              url="gridtrace.cerulea.io"
              caption="SAP result and Form 13 from the same data"
            />
          </div>
        </div>
      </section>

      {/* 6. GRIDTRACE BLOCKCHAIN, deep navy section */}
      <section
        data-aos="fade-up"
        data-aos-duration="600"
        className="mt-10 bg-foreground text-background"
      >
        <div className="py-20">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <Eyebrow variant="onDark">GridTrace Blockchain</Eyebrow>
            <h2 className="ff-title text-3xl font-bold text-background md:text-[40px]">
              The blockchain layer inside Cerulea GridTrace.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-background/70 md:text-lg">
              The GridTrace Blockchain is a private blockchain that runs on the
              Cerulea platform and works beside SAP. Every picture, reading and
              document gets a fingerprint at the moment of capture, and the
              acceptance checklist is sealed ahead of the inspection, so one rule
              applies to every supplier. SAP stays the system of record for stock
              and purchase orders.
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-4 px-6 md:grid-cols-2">
            {CHAIN_SPECS.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-background/10 bg-background/5 p-6"
              >
                <p className="font-mono text-[11px] font-bold tracking-widest text-chart-1 uppercase">
                  {item.label}
                </p>
                <p className="mt-2 text-lg font-bold text-background">
                  {item.value}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-background/60">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <p
              style={{ textAlign: "center" }}
              className="font-mono text-[11px] font-bold tracking-widest text-background/60 uppercase"
            >
              Two Validator Servers Confirm Each Entry
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 px-6">
              {CHAIN_TAGS.map((tag) => (
                <div
                  key={tag}
                  className="flex items-center gap-2 rounded-full border border-chart-1/30 bg-chart-1/10 px-4 py-2"
                >
                  <span className="size-2 rounded-full bg-chart-1" />
                  <span className="text-sm font-semibold text-background">
                    {tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. EVIDENCE */}
      <section data-aos="fade-up" data-aos-duration="600" className="mt-10 bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2">
          <div>
            <Eyebrow variant="accent">Evidence</Eyebrow>
            <h2 className="ff-title text-3xl font-bold text-foreground md:text-[40px]">
              Every decision opens with the evidence.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              A supervisor or an auditor opens any delivery in the desktop app and
              sees the full record: the documents, the approved checklist, every
              picture with the defects Cerulea Intelligence marked, every measured
              dimension beside its limit, the decision, the two signatures and the
              SAP reference. Each store sees the rejections of every other store.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              {EVIDENCE_NOTES.map((note) => (
                <div
                  key={note}
                  className="rounded-lg border border-chart-1/25 bg-chart-1/5 px-4 py-3"
                >
                  <p className="text-sm font-semibold text-chart-1">{note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-background p-8 shadow-[0_10px_40px_rgba(12,30,69,0.06)]">
            <p className="font-mono text-[11px] font-bold tracking-widest text-muted-foreground uppercase">
              The Delivery Record Presents
            </p>
            <ul className="mt-6 flex flex-col gap-4">
              {RECORD.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-chart-1/15">
                    <span className="size-1.5 rounded-full bg-chart-1" />
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. WHY GRIDTRACE */}
      <section data-aos="fade-up" data-aos-duration="600" className="mt-10 bg-card">
        <div className="pt-10">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Why Cerulea GridTrace</Eyebrow>
            <h2 className="ff-title text-3xl font-bold text-foreground md:text-[40px]">
              What Cerulea GridTrace does for a utility.
            </h2>
          </div>
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-x-8 gap-y-6 px-6 md:grid-cols-2">
            {WHY.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-chart-1/12 font-mono text-xs font-bold text-chart-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-base leading-relaxed text-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LIVE PLATFORM */}
      <section data-aos="fade-up" data-aos-duration="600" className="mt-10 pt-10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-2xl border border-chart-1/25 bg-chart-1/5 p-8 md:p-12">
            <div className="flex flex-col gap-10 md:flex-row md:items-start">
              <div className="flex-1">
                <Eyebrow variant="accent">Live Platform</Eyebrow>
                <h3 className="ff-title text-2xl font-bold text-foreground">
                  A working product, ready for a pilot.
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  The live platform at gridtrace.cerulea.io runs the full flow:
                  supplier registration, the phone app for the store, Cerulea
                  Intelligence, the GridTrace Blockchain, the SAP result and the
                  desktop app for supervisors.
                </p>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Contact Caerulean Bytechains for a demo account to explore the
                  full platform.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {LIVE_STATS.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-lg border border-border bg-background p-5"
                    >
                      <p className="ff-title text-2xl font-extrabold text-chart-1">
                        {s.value}
                      </p>
                      <p className="mt-1 text-xs leading-tight text-muted-foreground">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 md:pt-2">
                <Link href={GRIDTRACE_URL} target="_blank" rel="noopener noreferrer">
                  <Button variant="default" className="w-full">
                    Visit Cerulea GridTrace
                    <ExternalLink />
                  </Button>
                </Link>
                <Button link="/company/contact" variant="outline">
                  Request Demo Access
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

// ---------------------------------------------------------------------------
// Content (from Cerulea-GridTrace-Showcase-Page)
// ---------------------------------------------------------------------------

const GLANCE = [
  {
    stat: "8 steps",
    title: "Supplier to SAP stock",
    desc: "One delivery moves through eight ordered steps, from registration by the supplier to release into stock.",
  },
  {
    stat: "88 item types",
    title: "Ten categories of material",
    desc: "Transformers, poles, conductors, cables, insulators, switchgear, meters, line hardware, substation equipment and consumables.",
  },
  {
    stat: "On chain",
    title: "Sealed at capture",
    desc: "Every picture, reading and document gets a fingerprint on the GridTrace Blockchain at the moment of capture.",
  },
  {
    stat: "2 officers",
    title: "Two signatures for acceptance",
    desc: "The receiving officer and the check-measuring officer sign with two different accounts.",
  },
  {
    stat: "AI",
    title: "Checked against the specification",
    desc: "Cerulea Intelligence finds defects, reads name plates and test certificates, and asks for a retake of an unclear picture.",
  },
  {
    stat: "SAP",
    title: "Blockchain adds to SAP",
    desc: "Cerulea GridTrace reads the purchase order from SAP and returns the result. SAP stays the system of record for stock.",
  },
]

const PROBLEMS = [
  {
    title: "Material outside specification enters stock",
    desc: "Inspection depends on the receiving officer's memory of a technical specification of more than 100 pages.",
  },
  {
    title: "Checks by eye at the truck",
    desc: "Receiving officers measure with hand tools and judge defects by eye at the truck.",
  },
  {
    title: "One line on Form 13",
    desc: "Form 13 is the Report on Receipt of Material in Stores. It certifies good condition in one line, and the evidence stays on paper.",
  },
  {
    title: "The receipt reaches SAP weeks later",
    desc: "Store staff enter the receipt by hand from paper. SAP stock and the inspection evidence stay apart.",
  },
  {
    title: "Rejected material returns as new",
    desc: "Each store keeps separate rejection records. Material rejected at one store can arrive at another store as new material.",
  },
  {
    title: "Criteria differ between officers",
    desc: "Each officer applies the acceptance criteria from memory. The same material can pass at one store and fail at another.",
  },
]

const STAGES = [
  { step: "01", label: "Register the delivery", actor: "Supplier" },
  { step: "02", label: "Record the arrival", actor: "Receiving Officer" },
  { step: "03", label: "Capture", actor: "Receiving Officer & IoT Devices" },
  { step: "04", label: "Seal", actor: "GridTrace Blockchain" },
  { step: "05", label: "Analyse", actor: "Cerulea Intelligence" },
  { step: "06", label: "Decide", actor: "Smart Contract & Two Officers" },
  { step: "07", label: "Release or return", actor: "SAP" },
  { step: "08", label: "Supervise", actor: "Supervisor" },
]

const FEATURES: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: QrCode,
    title: "Delivery Registration & QR Challan",
    desc: "The supplier registers each delivery against the purchase order and uploads the test certificate. The delivery challan carries a QR code, and a scan at the store opens that delivery in the phone app.",
  },
  {
    icon: ClipboardCheck,
    title: "Checklist from the Specification",
    desc: "Cerulea Intelligence prepares the checklist from the technical specification. The utility engineer approves it, and the approved checklist stays fixed during the inspection.",
  },
  {
    icon: Camera,
    title: "Capture with Phone & Measuring Stations",
    desc: "The phone camera photographs each item, the name plate and the challan. The measuring bench takes small and medium items; the marked bay takes drums, crates and transformers.",
  },
  {
    icon: ScanSearch,
    title: "Defect Finding on Every Picture",
    desc: "Cerulea Intelligence marks each defect on the picture and gives a finding with a confidence value. The receiving officer confirms the finding or takes the picture again.",
  },
  {
    icon: FileText,
    title: "Name Plates & Test Certificates",
    desc: "Cerulea Intelligence reads name plates, serial numbers and markings and compares the text with the purchase order, and reads the laboratory, report number and batch number of the test certificate.",
  },
  {
    icon: Ruler,
    title: "Dimensions from Photographs",
    desc: "Printed markers of known size give the scale in millimetres, and the smart contract compares each dimension measured from the photograph with the limit in the specification.",
  },
  {
    icon: Gavel,
    title: "Decision by Smart Contract",
    desc: "The smart contract applies the same criteria to every supplier and returns accept, hold or reject. An override needs a stated reason and a senior officer, and the override stays on the record.",
  },
  {
    icon: Boxes,
    title: "SAP Result, Form 13 & Rejection Registry",
    desc: "Cerulea GridTrace sends the result to SAP, and Form 13 prints from the same data, so the store types the result once. The rejection registry shows every rejection to every store.",
  },
]

const CHAIN_SPECS = [
  {
    label: "Validation",
    value: "Two validator servers",
    detail: "Two validator servers confirm each entry on the GridTrace Blockchain.",
  },
  {
    label: "Integrity",
    value: "Fingerprint of every file",
    detail:
      "A fingerprint is a short code computed from a file. Any later change to the file shows as a different fingerprint.",
  },
  {
    label: "Fixed criteria",
    value: "Checklist sealed ahead of inspection",
    detail:
      "The acceptance criteria stay fixed on the GridTrace Blockchain during the inspection. One rule applies to every supplier.",
  },
  {
    label: "Control",
    value: "Nodes and access with the department",
    detail:
      "The GridTrace Blockchain is private. The department controls the nodes and the access.",
  },
]

const CHAIN_TAGS = [
  "Private chain",
  "Fingerprinted files",
  "Sealed at capture",
  "Beside SAP",
  "Department-controlled",
]

const EVIDENCE_NOTES = [
  "Desktop app, department accounts only. No public page.",
  "Cross-store rejection registry visible to every store.",
]

const RECORD = [
  "The delivery challan, the purchase order and the test certificate",
  "The approved checklist with each check marked pass or fail",
  "Each picture, with the defects Cerulea Intelligence marked",
  "Each measured dimension beside the limit in the specification",
  "The decision, the two signatures and any override with the reason",
  "The SAP reference and the printed Form 13",
  "The Blockchain record of each step",
]

const WHY = [
  "Stop material outside specification at the gate, with a checklist drawn from the technical specification",
  "Keep the evidence of every inspection: pictures, readings and documents sealed at capture",
  "Apply one rule to every supplier through a smart contract",
  "Require two officers with two different accounts for each acceptance",
  "Bring the receipt into SAP on the day of the decision, and print Form 13 from the same data",
  "Show every rejection to every store through the rejection registry",
  "See which supplier sends defective material and which defect returns",
  "Keep SAP as the system of record. Blockchain adds to SAP",
]

const LIVE_STATS = [
  { value: "8", label: "Steps from supplier to SAP stock" },
  { value: "88", label: "Item types in ten categories" },
  { value: "17,617 / 17,675", label: "Name plate characters read correctly in internal tests" },
  { value: "248 / 286", label: "Defects found in test photographs" },
  { value: "2", label: "Officers sign each acceptance" },
  { value: "108", label: "Numbered messages in nine groups" },
]
