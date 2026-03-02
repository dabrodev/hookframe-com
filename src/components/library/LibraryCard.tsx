"use client";

import { useState } from "react";
import Image from "next/image";
import { Copy, ImageIcon, Video, PlayCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LibraryCardProps {
    title: string;
    category: string;
    imageSrc: string;
    videoSrc?: string; // Optional for now
    imagePrompt: string;
    videoPrompt: string;
}

export function LibraryCard({ title, category, imageSrc, videoSrc, imagePrompt, videoPrompt }: LibraryCardProps) {
    const [activeTab, setActiveTab] = useState<"image" | "video">("image");
    const [copied, setCopied] = useState<"image" | "video" | null>(null);

    const handleCopy = (type: "image" | "video", text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(type);
        setTimeout(() => setCopied(null), 2000);
    };

    const activePrompt = activeTab === "image" ? imagePrompt : videoPrompt;

    return (
        <div className="flex flex-col bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-colors">
            {/* Media Header */}
            <div className="relative aspect-[9/16] sm:aspect-[4/5] w-full bg-black flex flex-col group">
                <AnimatePresence mode="wait">
                    {activeTab === "image" ? (
                        <motion.div
                            key="image-view"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0"
                        >
                            <Image src={imageSrc} alt={title} fill className="object-cover" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="video-view"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 flex items-center justify-center bg-[#0a0a0a]"
                        >
                            {videoSrc ? (
                                <video src={videoSrc} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                            ) : (
                                <div className="flex flex-col items-center justify-center text-center p-6 text-white/40">
                                    <PlayCircle className="w-16 h-16 mb-4 opacity-50" />
                                    <p className="font-semibold text-white/80 mb-1">Video Processing</p>
                                    <p className="text-sm">The cinematic AI video is being generated and will be available soon.</p>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-10">
                    <span className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-xs font-bold text-white border border-white/10">
                        {category}
                    </span>
                </div>

                {/* Toggle Controls overlays at the bottom of media */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 bg-black/60 backdrop-blur-xl p-1 rounded-full border border-white/10 flex items-center gap-1 shadow-2xl">
                    <button
                        onClick={() => setActiveTab("image")}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === "image" ? "bg-white text-black" : "text-white/60 hover:text-white hover:bg-white/10"
                            }`}
                    >
                        <ImageIcon className="w-4 h-4" />
                        Image
                    </button>
                    <button
                        onClick={() => setActiveTab("video")}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === "video" ? "bg-primary text-white" : "text-white/60 hover:text-white hover:bg-white/10"
                            }`}
                    >
                        <Video className="w-4 h-4" />
                        Video
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="p-6 flex flex-col flex-1 shrink-0">
                <h3 className="text-xl font-bold text-white mb-6">{title}</h3>

                <div className="flex-1 flex flex-col justify-between">
                    <div className="space-y-2 mb-6">
                        <div className="flex items-center justify-between shadow-sm">
                            <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                                {activeTab === "image" ? "Midjourney Image Prompt" : "Kling/Runway (Image-to-Video)"}
                            </span>
                        </div>
                        <div className="relative group">
                            <div className="p-4 rounded-xl bg-black/50 border border-white/5 font-mono text-sm text-white/70 leading-relaxed max-h-[140px] overflow-y-auto custom-scrollbar">
                                {activePrompt}
                            </div>
                            <button
                                onClick={() => handleCopy(activeTab, activePrompt)}
                                className="absolute top-2 right-2 p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-lg text-white opacity-0 group-hover:opacity-100 transition-all"
                                title="Copy prompt"
                            >
                                {copied === activeTab ? (
                                    <span className="text-xs font-semibold px-1">Copied!</span>
                                ) : (
                                    <Copy className="w-4 h-4" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        .custom-scrollbar::-webkit-scrollbar {
            width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(255, 255, 255, 0.2);
        }
      `}} />
        </div>
    );
}
