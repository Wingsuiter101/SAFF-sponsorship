import Image from "next/image";
import { assetPath } from "@/lib/basePath";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-10 flex flex-col items-center text-center px-6">
      <div className="mb-5 opacity-50">
        <Image src={assetPath("/dgo-logo-new.png")} alt="DGO" width={72} height={28} className="object-contain" />
      </div>
      <p className="text-white/40 text-sm mb-1">Confidential — intended solely for the addressee.</p>
      <p className="text-white/30 text-xs">© 2026 DGO</p>
    </footer>
  );
}
