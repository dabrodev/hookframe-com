"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const pathname = usePathname();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (pathname === "/") {
      e.preventDefault();
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        window.history.pushState({}, "", `/#${id}`);
      }
    }
  };
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-black/40 backdrop-blur-xl supports-[backdrop-filter]:bg-black/20">
      <div className="container mx-auto px-6 flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-extrabold text-2xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">Hookframe</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link href="/#features" onClick={(e) => handleScroll(e, 'features')} className="transition-colors text-white/60 hover:text-white">Features</Link>
          <Link href="/#how-it-works" onClick={(e) => handleScroll(e, 'how-it-works')} className="transition-colors text-white/60 hover:text-white">How it Works</Link>
          <Link href="/library" className="transition-colors text-white/60 hover:text-white">Template Library</Link>
        </nav>

        <div className="flex items-center space-x-4">
          <Link href="/#waitlist" onClick={(e) => handleScroll(e, 'waitlist')} className="h-10 px-4 py-2 inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90">
            Join Waitlist
          </Link>
        </div>
      </div>
    </header>
  );
}
