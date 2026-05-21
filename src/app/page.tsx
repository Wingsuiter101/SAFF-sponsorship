import { SponsorshipTiers } from "@/components/SponsorshipTiers";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <main className="flex flex-col w-full bg-black min-h-screen">
      <SponsorshipTiers />
      <SiteFooter />
    </main>
  );
}
