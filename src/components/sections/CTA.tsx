"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function CTA() {
    return (
        <section className="py-32 relative overflow-hidden bg-black flex items-center justify-center min-h-[60vh]">
            <div className="absolute inset-0 bg-[url('/images/ugc_hook_podcast_1772298899556.png')] bg-cover bg-center opacity-[0.03] mix-blend-screen" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-r from-primary to-pink-500 blur-[150px] opacity-30 rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="max-w-4xl mx-auto space-y-10 border border-white/10 bg-white/5 backdrop-blur-2xl rounded-[3rem] p-12 md:p-20 shadow-[0_0_100px_rgba(168,85,247,0.15)]"
                >
                    <h2 className="text-5xl font-black tracking-tighter md:text-7xl text-white leading-tight">
                        Stop losing views to <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-primary">bad hooks.</span>
                    </h2>
                    <p className="text-xl md:text-2xl text-white/70 max-w-[700px] mx-auto font-light">
                        Join the creators and media buyers who use Hookframe to guarantee attention in the critical first 3 seconds.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
                        <Button size="lg" className="h-16 px-12 text-lg font-bold w-full sm:w-auto bg-gradient-to-r from-primary to-pink-600 hover:from-primary/90 hover:to-pink-600/90 text-white rounded-full shadow-[0_0_40px_rgba(236,72,153,0.4)] transition-transform hover:scale-105 border-0">
                            Get Started for Free
                        </Button>
                        <p className="text-sm text-white/40 font-medium tracking-wide uppercase">No credit card required</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
