"use client";

import { motion } from "framer-motion";

const steps = [
    {
        number: "01",
        title: "Find a Proven Hook",
        description: "Search our massive UGC library for clips that are already performing on TikTok, Reels, or Shorts. Filter by niche, emotion, or format."
    },
    {
        number: "02",
        title: "Adapt or Remix using AI",
        description: "Need it to fit your vertical ad? Use our AI outpainting. Want a similar but original clip? Hit 'Remix' and specify your changes."
    },
    {
        number: "03",
        title: "Download & Go Viral",
        description: "Export your high-resolution hook instantly. Stitch it to your main video or run it as a standalone short to boost your retention."
    }
];

export function HowItWorks() {
    return (
        <section id="how-it-works" className="py-32 relative">
            <div className="absolute inset-0 bg-[#050505] -z-10" />
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
                    <h2 className="text-4xl font-black tracking-tight sm:text-5xl md:text-6xl text-white">
                        Start dominating in <span className="text-primary">3 steps.</span>
                    </h2>
                    <p className="text-white/60 text-xl font-light">
                        A frictionless workflow designed for editors, media buyers, and creators who value speed and retention above all.
                    </p>
                </div>

                <div className="relative grid gap-12 md:grid-cols-3 max-w-6xl mx-auto">
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: i * 0.2, ease: "easeOut" }}
                            className="relative p-8 rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent backdrop-blur-md flex flex-col items-center text-center space-y-6 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
                        >
                            <div className="absolute -inset-[1px] bg-gradient-to-b from-primary/30 to-transparent rounded-[2rem] -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-primary to-purple-500 p-[2px] shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                                <div className="w-full h-full rounded-full bg-black/80 flex items-center justify-center text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-white/60">
                                    {step.number}
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-white tracking-tight">{step.title}</h3>
                            <p className="text-white/60 leading-relaxed font-light text-lg">{step.description}</p>
                        </motion.div>
                    ))}

                    {/* Connecting line - visible only on md+ */}
                    <div className="hidden md:block absolute top-[5.5rem] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent -z-20" />
                </div>
            </div>
        </section>
    );
}
