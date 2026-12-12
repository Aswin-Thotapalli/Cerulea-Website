import type { Metadata } from "next"
import Link from "next/link"
import React from "react"
import {
  ShieldCheck,
  Search,
  History,
  Calculator,
  FileCheck,
  Ban,
  BookOpen,
  LayoutDashboard,
  ExternalLink,
  ArrowRight,
  type LucideIcon,
} from "lucide-react"
import SectionHeader from "@/components/SectionHeader"
import { Button } from "@/components/animate-ui/components/buttons/button"
import ChainFlowTabs, { type Flow } from "../_components/ChainFlowTabs"
import { Gallery, BrowserShot, type Shot } from "../_components/Gallery"
import pramaanHome from "@/assets/showcase/pramaan/home.webp"
import pramaanGateway from "@/assets/showcase/pramaan/gateway-console.webp"
import pramaanVerdict from "@/assets/showcase/pramaan/bid-verdict.webp"
import pramaanRegistry from "@/assets/showcase/pramaan/registry-checks.webp"
import pramaanPreference from "@/assets/showcase/pramaan/purchase-preference.webp"
import pramaanDpiit from "@/assets/showcase/pramaan/dpiit-national.webp"
import pramaanVigilance from "@/assets/showcase/pramaan/vigilance.webp"
import pramaanAnalytics from "@/assets/showcase/pramaan/compliance-analytics.webp"
import pramaanAudit from "@/assets/showcase/pramaan/audit-explorer.webp"
import pramaanVerify from "@/assets/showcase/pramaan/verify-record.webp"

export const metadata: Metadata = {
  title: "Cerulea PRAMAAN, Built on Cerulea",
  description:
    "Make in India compliance for public procurement, built on Cerulea. Every bid classified, corroborated against government registries and finalised on a permissioned chain, from submission to award.",
}

// Shared eyebrow, matches the dashed sharp-corner badge used site-wide.
// Cerulea PRAMAAN uses the violet accent (extra-1).
function Eyebrow({
  children,
  variant = "muted",
}: {
  children: React.ReactNode
  variant?: "muted" | "accent" | "onDark"
}) {
  const styles =
    variant === "accent"
      ? "border-extra-1/30 bg-extra-1/10 text-extra-1"
      : variant === "onDark"
        ? "border-background/20 bg-background/5 text-extra-1"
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

const PRAMAAN_URL = "https://pramaan.cerulea.io"

const SHOTS: Shot[] = [
  { src: pramaanHome, alt: "Cerulea PRAMAAN home", caption: "The compliance trust layer behind the Government e-Marketplace", url: "pramaan.cerulea.io" },
  { src: pramaanGateway, alt: "Cerulea PRAMAAN Gateway Console", caption: "Gateway Console, the GeM trigger points", url: "pramaan.cerulea.io" },
  { src: pramaanVerdict, alt: "Cerulea PRAMAAN bid verdict card", caption: "Bid verdict, Green, Yellow or Red", url: "pramaan.cerulea.io" },
  { src: pramaanRegistry, alt: "Cerulea PRAMAAN registry corroboration", caption: "Registry corroboration, eight checks", url: "pramaan.cerulea.io" },
  { src: pramaanPreference, alt: "Cerulea PRAMAAN purchase preference engine", caption: "Purchase preference, computed the same way every time", url: "pramaan.cerulea.io" },
  { src: pramaanDpiit, alt: "Cerulea PRAMAAN DPIIT national view", caption: "DPIIT national view, across 21 ministries", url: "pramaan.cerulea.io" },
  { src: pramaanVigilance, alt: "Cerulea PRAMAAN vigilance register", caption: "Vigilance register, every flag on the record", url: "pramaan.cerulea.io" },
  { src: pramaanAnalytics, alt: "Cerulea PRAMAAN compliance analytics", caption: "Compliance analytics across tenders", url: "pramaan.cerulea.io" },
  { src: pramaanAudit, alt: "Cerulea PRAMAAN audit explorer", caption: "Audit explorer, block by block", url: "pramaan.cerulea.io" },
  { src: pramaanVerify, alt: "Cerulea PRAMAAN public verification", caption: "Public verification, no account required", url: "pramaan.cerulea.io/verify" },
]

export default function PramaanShowcasePage() {
  return (
    <Gallery shots={SHOTS}>
    <main>
      {/* 1. HERO */}
      <section className="bg-card">
        <SectionHeader
          segments={[
            { label: "Built on Cerulea" },
            { label: "Government & Public Sector" },
          ]}
          headline1="Cerulea PRAMAAN"
          description="**Prove it is made in India.** Cerulea PRAMAAN is the compliance trust layer for Make in India public procurement, designed to sit behind the Government e-Marketplace. It checks every local-content declaration the moment a bid is submitted: the bid is classified, compared with the vendor's own history, corroborated against eight government registries and finalised on a tamper-evident ledger, so purchase preference rests on evidence rather than a self-declaration. GeM stays the marketplace. No token, no wallet, no gas."
          node={
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href={PRAMAAN_URL} target="_blank" rel="noopener noreferrer">
                <Button variant="default">
                  Visit Cerulea PRAMAAN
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
          <BrowserShot index={0} priority sizes="(max-width: 1024px) 100vw, 960px" />
        </div>
      </section>

      {/* 2. AT A GLANCE */}
      <section data-aos="fade-up" data-aos-duration="600" className="mt-10 pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow variant="accent">At a Glance</Eyebrow>
          <h2 className="ff-title text-3xl font-bold text-foreground md:text-[40px]">
            Six trigger points. One ledger.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            GeM calls six trigger points over a plain REST API. Each call is
            decided by deterministic engines and written to the Cerulea chain, with
            ministries, items, thresholds and calculation methods held as data
            rather than code.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 px-6 sm:grid-cols-2 lg:grid-cols-3">
          {GLANCE.map((g) => (
            <div
              key={g.title}
              className="rounded-xl border border-border bg-card p-6"
            >
              <p className="ff-title text-2xl font-extrabold text-extra-1">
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
              A declaration is only a claim until someone checks it.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              The Public Procurement (Preference to Make in India) Order gives
              purchase preference by local content, on the strength of what the
              bidder declares. Each weak point in that chain of trust carries a
              cost, in contracts awarded on a false claim and in honest
              manufacturers who lose to one. Cerulea PRAMAAN addresses each gap.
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

      {/* 4. PROCUREMENT FLOW, interactive flow switcher */}
      <section data-aos="fade-up" data-aos-duration="600" className="mt-10 pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow variant="accent">Procurement Flow</Eyebrow>
          <h2 className="ff-title text-3xl font-bold text-foreground md:text-[40px]">
            Every trigger. Every actor. One chain.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Every step follows the same shape: receive, validate, decide, anchor,
            return the chain reference. Switch between the tender lifecycle and the
            governance track to see each ordered step, its actor and what it
            writes.
          </p>
        </div>

        <div className="mx-auto max-w-6xl px-6">
          <ChainFlowTabs flows={PRAMAAN_FLOWS} accent="violet" />
        </div>

        <p className="mx-auto mt-10 max-w-3xl px-6 text-center text-sm leading-relaxed text-muted-foreground">
          The essential difference: the tender lifecycle runs once per tender, and
          the award is refused unless every record before it supports it.
          Governance runs across tenders: a rule change, a debarment or a flagged
          auditor takes effect on the next bid on the tender of any ministry, and
          never rewrites a record already on the chain.
        </p>

        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 px-6 md:grid-cols-2">
          <BrowserShot index={1} sizes="(max-width: 768px) 100vw, 560px" />
          <BrowserShot index={2} sizes="(max-width: 768px) 100vw, 560px" />
        </div>
      </section>

      {/* 5. KEY FEATURES */}
      <section data-aos="fade-up" data-aos-duration="600" className="mt-10 bg-card">
        <div className="pt-10">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Platform Features</Eyebrow>
            <h2 className="ff-title text-3xl font-bold text-foreground md:text-[40px]">
              Built for every actor in a tender.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-px bg-border md:grid-cols-2">
            {FEATURES.map((f) => {
              const Icon = f.icon
              return (
                <div key={f.title} className="bg-card p-8">
                  <div className="flex size-12 items-center justify-center rounded-md border border-extra-1/10 bg-background text-extra-1">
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

      {/* 5b. CONSOLES */}
      <section data-aos="fade-up" data-aos-duration="600" className="mt-10 pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow variant="accent">See It In Action</Eyebrow>
          <h2 className="ff-title text-3xl font-bold text-foreground md:text-[40px]">
            A console for every actor.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Real screens from the live platform. Click any screen to open it full
            size and step through the rest.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-x-6 gap-y-8 px-6 sm:grid-cols-2 lg:grid-cols-3">
          {[3, 4, 5, 6, 7, 8].map((i) => (
            <BrowserShot key={i} index={i} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px" />
          ))}
        </div>
      </section>

      {/* 6. CERULEA CHAIN, deep navy section */}
      <section
        data-aos="fade-up"
        data-aos-duration="600"
        className="mt-10 bg-foreground text-background"
      >
        <div className="py-20">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <Eyebrow variant="onDark">Cerulea Chain</Eyebrow>
            <h2 className="ff-title text-3xl font-bold text-background md:text-[40px]">
              The blockchain layer inside Cerulea PRAMAAN.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-background/70 md:text-lg">
              Cerulea PRAMAAN writes to a permissioned Cerulea chain with no token,
              no gas fees and no wallet setup. Every write is a signed transaction
              that carries the full record and its SHA-256 payload hash. The API
              answers only after the block holding it is finalised, and returns the
              transaction hash, block number and block hash from the chain.
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-4 px-6 md:grid-cols-2">
            {CHAIN_SPECS.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-background/10 bg-background/5 p-6"
              >
                <p className="font-mono text-[11px] font-bold tracking-widest text-extra-1 uppercase">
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
              Two Thirds of Voting Weight to Finalise
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 px-6">
              {VALIDATOR_SEATS.map((seat) => (
                <div
                  key={seat}
                  className="flex items-center gap-2 rounded-full border border-extra-1/30 bg-extra-1/10 px-4 py-2"
                >
                  <span className="size-2 rounded-full bg-extra-1" />
                  <span className="text-sm font-semibold text-background">
                    {seat}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. PUBLIC VERIFICATION */}
      <section data-aos="fade-up" data-aos-duration="600" className="mt-10 bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2">
          <div>
            <Eyebrow variant="accent">Public Verification</Eyebrow>
            <h2 className="ff-title text-3xl font-bold text-foreground md:text-[40px]">
              Anyone can verify. No account required.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              Every declaration and every certificate is anchored by its hash. A
              bidder, an auditor or a citizen holding the document can paste its
              SHA-256, or any transaction reference, and confirm that the record
              exists, which block finalised it and that the chain is intact, with no
              account and no blind trust. A second mode reads any block straight
              from the node, so anyone can re-confirm that it is linked to the one
              before it.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              {VERIFY_URLS.map((url) => (
                <div
                  key={url}
                  className="rounded-lg border border-extra-1/25 bg-extra-1/5 px-4 py-3"
                >
                  <p className="font-mono text-sm font-semibold break-all text-extra-1">
                    {url}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-background p-8 shadow-[0_10px_40px_rgba(12,30,69,0.06)]">
            <p className="font-mono text-[11px] font-bold tracking-widest text-muted-foreground uppercase">
              The Verification Page Presents
            </p>
            <ul className="mt-6 flex flex-col gap-4">
              {VERIFY_RECORD.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-extra-1/15">
                    <span className="size-1.5 rounded-full bg-extra-1" />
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

      {/* 7b. VERIFICATION SHOT */}
      <section data-aos="fade-up" data-aos-duration="600" className="bg-card">
        <div className="mx-auto max-w-4xl px-6 pb-20">
          <BrowserShot index={9} sizes="(max-width: 1024px) 100vw, 820px" />
        </div>
      </section>

      {/* 8. WHY PRAMAAN */}
      <section data-aos="fade-up" data-aos-duration="600" className="mt-10 bg-card">
        <div className="pt-10">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Why Cerulea PRAMAAN</Eyebrow>
            <h2 className="ff-title text-3xl font-bold text-foreground md:text-[40px]">
              What it does for public procurement.
            </h2>
          </div>
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-x-8 gap-y-6 px-6 md:grid-cols-2">
            {WHY.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-extra-1/12 font-mono text-xs font-bold text-extra-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-base leading-relaxed text-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LIVE SHOWCASE PLATFORM */}
      <section data-aos="fade-up" data-aos-duration="600" className="mt-10 pt-10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-2xl border border-extra-1/25 bg-extra-1/5 p-8 md:p-12">
            <div className="flex flex-col gap-10 md:flex-row md:items-start">
              <div className="flex-1">
                <Eyebrow variant="accent">Live Showcase Platform</Eyebrow>
                <h3 className="ff-title text-2xl font-bold text-foreground">
                  A working ledger you can verify today.
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  The live platform at pramaan.cerulea.io runs on a Cerulea chain,
                  pre-loaded with realistic showcase data: 15 registered vendors, 10
                  tenders across computers, telecom equipment, software, printers,
                  cables and cement, the rule registry of 21 nodal ministries,
                  baseline bids, a cross-tender anomaly, two debarments, CA
                  certifications and an engine upgrade. A guided walkthrough runs 13
                  scenarios in about ten minutes, and the Gateway Console holds 60
                  scripted bids that post exactly what GeM would send.
                </p>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Contact Caerulean Bytechains for an access code to explore the
                  full platform.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {LIVE_STATS.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-lg border border-border bg-background p-5"
                    >
                      <p className="ff-title text-2xl font-extrabold text-extra-1">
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
                <Link href={PRAMAAN_URL} target="_blank" rel="noopener noreferrer">
                  <Button variant="default" className="w-full">
                    Visit Cerulea PRAMAAN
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
    </Gallery>
  )
}

// ---------------------------------------------------------------------------
// Content (from Cerulea-PRAMAAN-Showcase-Page-Content)
// ---------------------------------------------------------------------------

const GLANCE = [
  {
    stat: "6 triggers",
    title: "Bid to award, one API",
    desc: "Bid submission, bid evaluation, preference calculation, CA certification, debarment and rule update, with the committee decision and the award gate alongside.",
  },
  {
    stat: "3 verdicts",
    title: "Green, Yellow, Red",
    desc: "Every bid is Eligible, Eligible with review or Blocked, with the computed class, the reasons and the chain reference on one card.",
  },
  {
    stat: "8 registries",
    title: "Corroborated, not self-declared",
    desc: "GSTN, ICEGATE, DGFT, Udyam, MCA21, PAN, BIS and PLI records are checked against each declaration and scored.",
  },
  {
    stat: "21 ministries",
    title: "Rules as data",
    desc: "33 category rules across 21 nodal ministries, each shown with the notification it rests on and versioned on chain. A new item or ministry is a rule, not a release.",
  },
  {
    stat: "On chain",
    title: "Anchored, not asserted",
    desc: "Every write is a finalised transaction on a permissioned Cerulea chain, and every response carries the chain's own transaction hash and block.",
  },
  {
    stat: "Public",
    title: "Verification without disclosure",
    desc: "Anyone holding a declaration or a certificate can confirm it is on the ledger, without seeing price, quantity or declared percentage.",
  },
]

const PROBLEMS = [
  {
    title: "Self-declared local content",
    desc: "A bidder declares a percentage and a class, and nothing compares the figure with what the same vendor filed elsewhere or with what the government's own registries hold.",
  },
  {
    title: "No memory across tenders",
    desc: "The same product is declared at 86 percent on one tender and 30 percent on another, and neither procuring entity sees the other declaration.",
  },
  {
    title: "Debarment stays in one ministry",
    desc: "A vendor debarred by one ministry bids the following week on another ministry's tender, because the registry is not consulted at the point of bidding.",
  },
  {
    title: "Certificates nobody matches",
    desc: "Above Rs 10 crore a chartered accountant's certificate is mandatory, yet the certified figure is rarely matched against the declaration, and an auditor who certifies a false claim carries no record of it.",
  },
  {
    title: "Preference worked out by hand",
    desc: "Price bands, quantity splits, the MSE and Make in India matrix and tie-breaks are computed on spreadsheets, differently by each committee, with no trace of how the award was reached.",
  },
  {
    title: "Rules scattered across notifications",
    desc: "Thresholds, calculation methods and mandatory-sourcing lists differ by ministry and item and change by notification, so a committee cannot be sure which rule applied on the day of the bid.",
  },
]

const PRAMAAN_FLOWS: Flow[] = [
  {
    id: "tender",
    label: "Tender Lifecycle",
    note: "The unit is the bid. 7 ordered steps, from submission to award. Each step reads the records the step before it finalised.",
    stages: [
      { step: "01", label: "Bid Submission", actor: "GeM, for the vendor" },
      { step: "02", label: "Registry Corroboration", actor: "Verification Engine" },
      { step: "03", label: "Bid Evaluation", actor: "Procuring Entity" },
      { step: "04", label: "Preference Calculation", actor: "Procuring Entity" },
      { step: "05", label: "Committee Decision", actor: "Tender Committee" },
      { step: "06", label: "CA Certification", actor: "Chartered Accountant" },
      { step: "07", label: "Award", actor: "Tender Committee" },
    ],
  },
  {
    id: "governance",
    label: "Governance & Oversight",
    note: "The unit is the rule or the registry entry. 6 actions that run across tenders and take effect on the next bid.",
    stages: [
      { step: "01", label: "Rule Update", actor: "Nodal Ministry" },
      { step: "02", label: "Logic Upgrade", actor: "Governance Approvers" },
      { step: "03", label: "Debarment", actor: "Debarring Ministry" },
      { step: "04", label: "Auditor Flagging", actor: "Auditor Ledger" },
      { step: "05", label: "Vigilance Review", actor: "CVC / Audit" },
      { step: "06", label: "Public Verification", actor: "Anyone" },
    ],
  },
]

const FEATURES: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: ShieldCheck,
    title: "Classification & Verdict",
    desc: "Each bid is classified Class-I, Class-II or Non-local against the rule in force for its item, by one of four methods: standard, component level, weighted module or custom. The outcome is a verdict card, Green, Yellow or Red, with the computed class, the effective local content and the reasons in plain words.",
  },
  {
    icon: Search,
    title: "Registry Corroboration",
    desc: "Eight checks run on every submission: GST status and turnover, customs import intensity from ICEGATE, the importer code from DGFT, Udyam MSE status, MCA21 company status, PAN, BIS registration and the PLI beneficiary list. An inactive GSTIN or a struck-off company blocks the bid; a contradiction sends it for review.",
  },
  {
    icon: History,
    title: "Cross-Tender Consistency",
    desc: "Every declaration is compared with the vendor's own earlier ones. The same product at a different percentage, a sudden jump in class, a change of manufacturing location or a volume beyond stated capacity is flagged on the bid and in the vigilance register.",
  },
  {
    icon: Calculator,
    title: "Purchase Preference Engine",
    desc: "Divisible and non-divisible tenders, the 20 percent margin of purchase preference, the 15 percent MSE band, the MSE and Make in India matrix, Para 3A mandatory sourcing and tie-breaks are computed the same way every time, and the full decision trace is recorded with the recommendation.",
  },
  {
    icon: FileCheck,
    title: "CA Certification & Award Gate",
    desc: "A chartered accountant's certificate is anchored by its hash, with the firm registration and membership number, and matched against the declaration. Above Rs 10 crore the award is refused until a matching certificate exists for every awardee.",
  },
  {
    icon: Ban,
    title: "Cross-Ministry Debarment",
    desc: "One registry for every ministry. A debarred vendor is blocked at submission, excluded at preference calculation and refused at award, on any ministry's tender, citing the debarring authority and reason. A false-declaration debarment also flags the auditor who certified the vendor.",
  },
  {
    icon: BookOpen,
    title: "Rule Registry & Governed Change",
    desc: "Thresholds, methods, Para 3A and PLI linkage are held per item and per ministry. A ministry can change only its own rules, never below the DPIIT floor, and every change is versioned with the old value, the new value, the admin and the time. Engine upgrades need more than one approver.",
  },
  {
    icon: LayoutDashboard,
    title: "Role-Scoped Consoles",
    desc: "Vendor, Procuring Entity, Nodal Ministry, DPIIT, CVC / Audit and Chartered Accountant each have a console scoped to their own work. A vendor sees only its own declarations, DPIIT sees the national rollup, and vigilance sees every flag linked to its record.",
  },
]

const CHAIN_SPECS = [
  {
    label: "Consensus",
    value: "DCF with finality votes",
    detail:
      "Blocks are produced under Cerulea's Dynamic Consensus Framework and finalised by validator votes once two thirds of the voting weight has signed.",
  },
  {
    label: "Speed",
    value: "Final in under a second",
    detail:
      "A verdict comes back with its block already final, so a bid is never shown as accepted before it is on the record.",
  },
  {
    label: "Integrity",
    value: "The chain is the record",
    detail:
      "The application database is only a mirror. It can be discarded and rebuilt block by block from the chain, and an integrity check re-reads every mirrored block from the node.",
  },
  {
    label: "Documents",
    value: "Digest on chain, file off chain",
    detail:
      "Declarations and certificates are anchored by their SHA-256 digest, so the original file can be checked against the ledger without storing it on chain.",
  },
]

const VALIDATOR_SEATS = ["GeM Gateway", "DPIIT", "Nodal Ministry"]

const VERIFY_URLS = [
  "pramaan.cerulea.io/verify",
  "pramaan.cerulea.io/verify?mode=chain",
]

const VERIFY_RECORD = [
  "Whether the record exists in a finalised block",
  "The record type and when it was recorded",
  "The transaction reference, block number and block hash",
  "What the reference was matched by: declaration, certificate or transaction",
  "Chain integrity, re-checked against the node",
  "Block proof: previous hash, Merkle root, validator quorum and transactions",
  "No commercial value: price, quantity and percentage are never shown",
]

const WHY = [
  "Catch a false or inflated local-content claim at submission, before evaluation begins",
  "Give every tender committee the same preference computation, with the full decision trace on the record",
  "Block a debarred vendor on every ministry's tenders from the moment the debarment is recorded",
  "Refuse an award above Rs 10 crore until a matching CA certificate is on the ledger",
  "Hold auditors to account with a risk score built from the certificates they signed",
  "Give DPIIT a national view across 21 nodal ministries, and vigilance a register that links every flag to its record",
  "Integrate through six REST trigger points with a published OpenAPI schema, while GeM stays the marketplace",
  "Sovereign and permissioned, with no token and no public chain, and white-label ready with your branding and your domain",
]

const LIVE_STATS = [
  { value: "6", label: "GeM trigger points" },
  { value: "13", label: "Guided scenarios, 35 steps" },
  { value: "21 / 33", label: "Nodal ministries / category rules" },
  { value: "8", label: "Government registries checked" },
  { value: "SHA-256", label: "Signed & anchored records" },
  { value: "< 1 s", label: "Finality on the Cerulea chain" },
]
