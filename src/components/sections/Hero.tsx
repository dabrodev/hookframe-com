"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Hero() {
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
        <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-32 flex items-center">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-primary/20 blur-[120px] rounded-full point-events-none" />

            <div className="container relative z-10 mx-auto px-6">
                <div className="grid gap-16 lg:grid-cols-2 lg:gap-8 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="flex flex-col justify-center space-y-8"
                    >
                        <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80 backdrop-blur-md w-fit">
                            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                            The new era of short-form content
                        </div>

                        <div className="space-y-6">
                            <h1 className="text-6xl font-black tracking-tighter sm:text-7xl xl:text-8xl leading-[1.1]">
                                Stop the <br />
                                Scroll. <br />
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-400 to-primary/80 animate-gradient">Instantly.</span>
                            </h1>
                            <p className="max-w-[600px] text-lg text-white/60 sm:text-xl font-light leading-relaxed">
                                Hookframe provides creators and marketers with highly engaging "hooks" for the crucial first 3 seconds. Access our curated library or generate new variations with AI.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link href="/#waitlist" onClick={(e) => handleScroll(e, 'waitlist')} className="h-14 px-8 flex items-center justify-center text-base bg-white text-black hover:bg-white/90 rounded-full font-semibold transition-transform hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.2)]">
                                Become a Betatester
                            </Link>
                            <Link href="/library" className="h-14 px-8 flex items-center justify-center text-base rounded-full border border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-colors text-white font-medium">
                                Explore Library
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotateY: 10 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        className="relative mx-auto w-full max-w-[450px] aspect-[9/16] lg:max-w-none perspective-1000"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-purple-500/20 rounded-[2rem] blur-3xl transform rotate-6" />
                        <div className="relative rounded-[2rem] overflow-hidden border border-white/20 shadow-[0_0_100px_rgba(0,0,0,0.5)] bg-black/50 aspect-[9/16] transform transition-transform hover:-translate-y-2 duration-500">
                            <Image
                                src="/images/ugc_hook_hero_subway_1772439473120.png"
                                alt="Visual Hook Example"
                                fill
                                className="object-cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-8 opacity-0 hover:opacity-100 transition-opacity duration-300">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="px-3 py-1 bg-primary text-white text-[10px] font-black tracking-wider rounded-sm uppercase">Bizarre / Surreal</span>
                                </div>
                                <p className="text-white font-bold text-xl leading-snug drop-shadow-lg">Scroll-Stopping Sighting Hook.</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
