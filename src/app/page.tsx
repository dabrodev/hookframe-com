import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { LibraryPreview } from "@/components/sections/LibraryPreview";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <div className="flex flex-col pb-0">
      <Hero />
      <Features />
      <LibraryPreview />
      <HowItWorks />
      <CTA />
    </div>
  );
}
