"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { assetPath, appPath, FULL_PROPOSAL_URL } from "@/lib/basePath";

const tiers = [
  {
    name: "Title Sponsor",
    price: "40 Lakhs",
    naming: "Your brand presents SAFF Women's Championship",
    benefits: [
      "Permanent top-left logo on broadcast",
      "50% commercial inventory (TVC, Aston, L-Shape)",
      "Split-screen TVC during interruptions",
      "In-app ads — 3 placements",
      "Co-branded social posts",
    ],
    featured: true,
    fullProposal: true,
  },
  {
    name: "Powered By",
    price: "20 Lakhs",
    naming: "SAFF Women's Championship — Powered by your brand",
    benefits: ["20% commercial inventory", "Co-branded social posts"],
    featured: false,
    fullProposal: false,
  },
  {
    name: "Co-Powered By",
    price: "15 Lakhs",
    naming: "SAFF Women's Championship — Co-Powered by your brand",
    benefits: ["15% commercial inventory", "Co-branded social posts"],
    featured: false,
    fullProposal: false,
  },
  {
    name: "Co-Sponsor × 2",
    price: "5 Lakhs each",
    naming: "SAFF Women's Championship — Co-sponsored by your brand",
    benefits: ["7.5% commercial inventory each", "Co-branded social posts"],
    featured: false,
    fullProposal: false,
  },
];

export function SponsorshipTiers() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-white/10 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image src={assetPath("/dgo-logo-new.png")} alt="DGO" width={64} height={26} className="object-contain" />
            <span className="text-white/30 text-xs hidden sm:inline">|</span>
            <span className="text-xs uppercase tracking-widest text-white/50 hidden sm:inline">
              SAFF Women&apos;s Championship 2026
            </span>
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">Nepal digital broadcast</span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="text-dgo font-mono text-sm mb-2">DGO</p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Sponsorship Tiers</h1>
          <p className="text-white/50 text-sm md:text-base font-light">
            SAFF Women&apos;s Championship 2026 · May 25 – June 5 · Nepal telecast
          </p>
        </motion.div>

        <div className="space-y-4">
          {tiers.map((tier, i) => (
            <motion.article
              key={tier.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={
                tier.featured
                  ? "rounded-2xl p-[1px] bg-gradient-dgo"
                  : "rounded-2xl border border-white/10 bg-zinc-950/80"
              }
            >
              <div className={`rounded-2xl p-5 md:p-6 ${tier.featured ? "bg-zinc-950" : ""}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-3 mb-3">
                  <h2 className="text-lg md:text-xl font-bold text-white">{tier.name}</h2>
                  <p className="text-gradient-dgo font-bold text-lg tabular-nums">NPR {tier.price}</p>
                </div>
                <p className="text-white/70 text-sm mb-4 font-light italic">&ldquo;{tier.naming}&rdquo;</p>
                <ul className="space-y-1.5 mb-4">
                  {tier.benefits.map((b) => (
                    <li key={b} className="text-white/55 text-sm flex gap-2">
                      <span className="text-dgo shrink-0">·</span>
                      {b}
                    </li>
                  ))}
                </ul>
                {tier.fullProposal && (
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <Link
                      href={appPath("/full")}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-dgo text-white text-sm font-medium hover:opacity-90 transition-opacity"
                    >
                      Full Title Sponsor proposal
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={FULL_PROPOSAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-white/70 text-sm hover:border-white/30 hover:text-white transition-colors"
                    >
                      Open link
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-10 text-xs text-white/35 leading-relaxed max-w-2xl">
          Recommended: 3–4 tiers. Category exclusivity may be added where commercially feasible.
        </p>
      </main>
    </div>
  );
}
