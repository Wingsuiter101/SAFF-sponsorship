import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Stats } from "@/components/Stats";
import { Deliverables } from "@/components/Deliverables";
import { Investment } from "@/components/Investment";
import { Tournament } from "@/components/Tournament";
import { Schedule } from "@/components/Schedule";
import { Viewership } from "@/components/Viewership";
import { SiteFooter } from "@/components/SiteFooter";
import Link from "next/link";
import { appPath } from "@/lib/basePath";

export default function FullProposalPage() {
  return (
    <main className="flex flex-col w-full bg-black">
      <div className="fixed top-4 left-4 z-50">
        <Link
          href={appPath("/")}
          className="text-xs uppercase tracking-widest text-white/50 hover:text-white border border-white/10 bg-black/80 backdrop-blur px-4 py-2 rounded-full transition-colors"
        >
          ← Tiers overview
        </Link>
      </div>
      <Hero />
      <About />
      <Experience />
      <Stats />
      <Deliverables />
      <Investment />
      <Tournament />
      <Schedule />
      <Viewership />
      <SiteFooter />
    </main>
  );
}
