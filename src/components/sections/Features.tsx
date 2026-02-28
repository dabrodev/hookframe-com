"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const features = [
    {
        title: "The Hook Library",
        description: "Browse thousands of pre-existing, high-retention visual hooks proven to stop the scroll. Download instantly.",
        image: "/images/ugc_hook_reaction_1772298870599.png"
    },
    {
        title: "AI Format & Localization",
        description: "Convert horizontal clips into perfect 9:16 vertical hooks seamlessly, and auto-translate them into any language with AI dubbing.",
        image: "/images/ugc_hook_podcast_1772298899556.png"
    },
    {
        title: "AI 'Remix' Variations",
        description: "Found a satisfying cleaning hook? Use AI to generate a legally distinct, equally satisfying variation.",
        image: "/images/ugc_hook_cleaning_1772298886122.png"
    }
];

export function Features() {
    return (
        <section id="features" className="py-32 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black -z-10" />
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
                    <h2 className="text-4xl font-black tracking-tight sm:text-5xl md:text-6xl text-white">
                        Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">go viral.</span>
                    </h2>
                    <p className="text-white/60 text-xl font-light">
                        Hookframe combines a massive UGC library with powerful AI tools to give you an unfair advantage in the attention economy.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
                            className="group relative overflow-hidden rounded-[2rem] border border-white/5 bg-white/[0.02] backdrop-blur-xl p-3 transition-all hover:bg-white/[0.04] hover:border-white/10"
                        >
                            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-black mb-8 opacity-80 group-hover:opacity-100 transition-opacity">
                                <Image
                                    src={feature.image}
                                    alt={feature.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-primary/20 mix-blend-overlay transition-opacity duration-500" />
                                <div className="absolute bottom-6 left-6 right-6">
                                    <div className="h-10 w-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mb-4 border border-white/20">
                                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white tracking-tight">{feature.title}</h3>
                                </div>
                            </div>
                            <div className="px-5 pb-8">
                                <p className="text-white/60 leading-relaxed font-light text-lg">{feature.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
