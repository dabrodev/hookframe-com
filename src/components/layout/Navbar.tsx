"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-black/40 backdrop-blur-xl supports-[backdrop-filter]:bg-black/20">
      <div className="container mx-auto px-6 flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-extrabold text-2xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">Hookframe</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link href="#features" className="transition-colors text-white/60 hover:text-white">Features</Link>
          <Link href="#how-it-works" className="transition-colors text-white/60 hover:text-white">How it Works</Link>
          <Link href="#library" className="transition-colors text-white/60 hover:text-white">Template Library</Link>
        </nav>

        <div className="flex items-center space-x-4">
          <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground hidden sm:inline-block">
            Sign In
          </Link>
          <Button>Get Started</Button>
        </div>
      </div>
    </header>
  );
}
