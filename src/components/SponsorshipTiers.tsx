"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section } from "./ui/Section";
import { assetPath, appPath } from "@/lib/basePath";

type Tier = {
  id: string;
  name: string;
  price: string;
  priceUnit: string;
  priceNote?: string;
  label: string;
  naming: string;
  benefits: string[];
  bgImage?: string;
  fullProposal?: boolean;
};

const tiers: Tier[] = [
  {
    id: "01",
    label: "Flagship",
    name: "Title Sponsor",
    price: "40",
    priceUnit: "Lakhs",
    naming: "Your brand presents SAFF Women's Championship",
    benefits: [
      "Permanent top-left logo on broadcast",
      "50% commercial inventory (TVC, Aston, L-Shape)",
      "Split-screen TVC during interruptions",
      "In-app ads — 3 placements",
      "Co-branded social posts",
    ],
    bgImage: "/1.png",
    fullProposal: true,
  },
  {
    id: "02",
    label: "Tier II",
    name: "Powered By",
    price: "20",
    priceUnit: "Lakhs",
    naming: "SAFF Women's Championship — Powered by your brand",
    benefits: ["20% commercial inventory", "Co-branded social posts"],
    bgImage: "/2.jpeg",
  },
  {
    id: "03",
    label: "Tier III",
    name: "Co-Powered By",
    price: "15",
    priceUnit: "Lakhs",
    naming: "SAFF Women's Championship — Co-Powered by your brand",
    benefits: ["15% commercial inventory", "Co-branded social posts"],
    bgImage: "/3.jpg",
  },
  {
    id: "04",
    label: "Tier IV",
    name: "Co-Sponsor",
    price: "5",
    priceUnit: "Lakhs",
    priceNote: "× 2 slots",
    naming: "SAFF Women's Championship — Co-sponsored by your brand",
    benefits: ["7.5% commercial inventory each", "Co-branded social posts"],
    bgImage: "/2.jpeg",
  },
];

function TierCard({ tier, index }: { tier: Tier; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.85, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      <div className="absolute -left-2 md:-left-6 -top-6 md:-top-10 text-[88px] md:text-[120px] font-bold text-white/[0.04] select-none pointer-events-none tracking-tighter">
        {tier.id}
      </div>

      <div className="rounded-3xl p-[1px] bg-gradient-dgo">
        <div className="rounded-3xl bg-zinc-950 relative overflow-hidden">
          {tier.bgImage && (
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <Image src={assetPath(tier.bgImage)} alt="" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/95 to-black/80" />
            </div>
          )}

          <div className="relative z-10 p-8 md:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-dgo mb-3 font-medium">{tier.label}</p>
              <h4 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-3">{tier.name}</h4>
              <p className="text-white/55 text-base md:text-lg font-light italic max-w-xl mb-8">&ldquo;{tier.naming}&rdquo;</p>

              <ul className="space-y-3 border-l-2 border-dgo/40 pl-6">
                {tier.benefits.map((b) => (
                  <li key={b} className="text-white/75 text-base md:text-lg font-light">
                    {b}
                  </li>
                ))}
              </ul>

              {tier.fullProposal && (
                <a
                  href={appPath("/full")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 mt-10 text-white font-medium"
                >
                  <span className="px-6 py-3 rounded-full bg-gradient-dgo text-sm uppercase tracking-wider group-hover:opacity-90 transition-opacity">
                    View full Title Sponsor proposal
                  </span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              )}
            </div>

            <div className="lg:text-right shrink-0">
              <p className="text-xs text-white/40 uppercase tracking-[0.25em] mb-2">Investment</p>
              <p className="text-[80px] md:text-[100px] lg:text-[120px] font-black text-white leading-none tracking-tighter">
                {tier.price}
              </p>
              <p className="text-3xl md:text-4xl font-black text-gradient-dgo uppercase tracking-tight -mt-2">
                {tier.priceUnit}
              </p>
              {tier.priceNote && (
                <p className="text-sm text-white/50 mt-2 uppercase tracking-widest">{tier.priceNote}</p>
              )}
              <p className="text-xs text-white/40 uppercase tracking-widest mt-3">NPR</p>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function SponsorshipTiers() {
  return (
    <Section className="bg-black border-t border-white/5 py-28 md:py-36">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl mx-auto mb-20 md:mb-28"
      >
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="text-dgo font-mono text-sm">01</span>
          <h2 className="text-sm uppercase tracking-widest text-white/50">Partnership Options</h2>
        </div>
        <h3 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.95] mb-6">
          Sponsorship <span className="text-gradient-dgo">Tiers</span>
        </h3>
        <p className="text-white/60 text-lg md:text-xl font-light">
          Nepal digital broadcast · May 25 – June 5, 2026
        </p>
      </motion.div>

      <div className="flex flex-col gap-16 md:gap-20 max-w-6xl mx-auto w-full">
        {tiers.map((tier, i) => (
          <TierCard key={tier.id} tier={tier} index={i} />
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-xs text-white/30 uppercase tracking-[0.2em] text-center max-w-lg mx-auto mt-20 pt-8 border-t border-white/5"
      >
        Recommended: 3–4 tiers · Category exclusivity where commercially feasible
      </motion.p>
    </Section>
  );
}
