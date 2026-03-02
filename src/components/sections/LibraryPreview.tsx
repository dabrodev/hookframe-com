"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const libraryClips = [
    { src: "/images/ugc_hook_reaction_1772298870599.png", views: "12.4M", category: "Reaction" },
    { src: "/images/ugc_hook_cleaning_1772298886122.png", views: "8.2M", category: "Satisfying" },
    { src: "/images/ugc_hook_podcast_1772298899556.png", views: "4.1M", category: "Podcast" },
    { src: "/images/ugc_hook_fitness_1772299726844.png", views: "15.7M", category: "Fitness" },
    { src: "/images/ugc_hook_unboxing_1772299739718.png", views: "6.3M", category: "Unboxing" },
    { src: "/images/ugc_hook_dance_1772299754528.png", views: "22.9M", category: "Trend" },
    { src: "/images/ugc_hook_shock_car_1772300461923.png", views: "34.1M", category: "Shocking" },
    { src: "/images/ugc_hook_shock_sports_1772300476311.png", views: "18.5M", category: "Sports" },
    { src: "/images/ugc_hook_shock_street_1772300489824.png", views: "11.2M", category: "Street" },
    { src: "/images/ugc_hook_surreal_bodybuilder_1772438799626.png", views: "45.8M", category: "Surreal / Sighting" },
    { src: "/images/ugc_hook_surreal_portrait_1772439031997.png", views: "41.5M", category: "Surreal / Aesthetic" },
    { src: "/images/ugc_hook_surreal_glitch_1772436194107.png", views: "51.2M", category: "Surreal / Glitch" },
    { src: "/images/ugc_hook_hero_emotion_1772439258819.png", views: "38.9M", category: "Raw Emotion" },
];

export function LibraryPreview() {
    return (
        <section id="library" className="py-24 relative overflow-hidden bg-[#020202] border-y border-white/5">
            <div className="container mx-auto px-6 mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                    <h2 className="text-3xl font-black text-white sm:text-4xl">Browse the Viral Archive</h2>
                    <p className="text-white/60 mt-2 text-lg">Thousands of high-retention hooks ready to go.</p>
                </div>
                <button className="px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-semibold transition-colors flex items-center gap-2">
                    Explore All Hooks <span aria-hidden="true">&rarr;</span>
                </button>
            </div>

            {/* Marquee Container */}
            <div className="flex w-[200%] gap-6 animate-[scroll_30s_linear_infinite] px-6">
                {[...libraryClips, ...libraryClips].map((clip, i) => (
                    <div key={i} className="relative aspect-[9/16] w-[280px] sm:w-[320px] rounded-2xl overflow-hidden shrink-0 group border border-white/10">
                        <Image
                            src={clip.src}
                            alt={clip.category}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700 blur-[2px] group-hover:blur-none"
                        />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors" />
                        <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/80 via-transparent to-transparent">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="px-2 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-bold rounded">{clip.category}</span>
                                <span className="text-white text-sm font-medium flex items-center gap-1">
                                    <svg className="w-3 h-3 fill-primary" viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5z" /></svg>
                                    {clip.views}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* CSS animation for scrolling */}
            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-50% - 1.5rem)); }
        }
      `}} />
        </section>
    );
}
