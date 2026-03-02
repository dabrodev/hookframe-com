import { LibraryCard } from "@/components/library/LibraryCard";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";

export const metadata = {
    title: "Hook Library - Hookframe",
    description: "Explore our archive of high-retention viral hooks.",
};

const hooksData = [
    {
        title: "Satisfying ASMR Slice",
        category: "Sensory / ASMR",
        imageSrc: "/images/ugc_hook_cleaning_1772298886122.png",
        imagePrompt: "A vertical mobile phone style photo, extreme close up of a hand using a sharp tool to cleanly slice through a highly textured, vibrant neon colored kinetic sand block. Intensely satisfying ASMR visual, bright and premium lighting, highly engaging scroll-stopping TikTok viral hook aesthetic. Real life amateur photography. --ar 9:16",
        videoPrompt: "[Use Image as Reference] A slow-motion, extremely satisfying macro video of a sharp utility knife slicing perfectly through a glowing neon kinetic sand block. The sand crumbles perfectly. Raw smartphone video aesthetic, high framerate, ASMR style, no background noise, visually intense and dopamine-inducing.",
    },
    {
        title: "The Near-Miss Dashcam",
        category: "Shock / Action",
        imageSrc: "/images/ugc_hook_shock_car_1772300461923.png",
        imagePrompt: "A vertical mobile phone style photo from a car dashboard POV, capturing a shocking near-miss traffic incident or crazy event on the road ahead, authentic user generated content style, slightly blurry motion, raw dashcam look. Real life amateur photography. --ar 9:16",
        videoPrompt: "[Use Image as Reference] A sudden, shaky dashcam-style video recording of a black sedan suddenly swerving to avoid a massive collision on a busy highway, tire smoke trails, chaotic and intensely authentic raw smartphone footage. High tension, fast movement, scroll-stopping shock factor.",
    },
    {
        title: "Subway Alien Sighting",
        category: "Surreal / Sci-Fi",
        imageSrc: "/images/ugc_hook_surreal_alien_1772436180061.png",
        imagePrompt: "A vertical raw iPhone photo taken on a normal subway train. Sitting across is a woman who looks breathtakingly beautiful but subtly non-human—unnaturally perfect silver-toned skin and slightly glowing eyes. Candid shot, harsh fluorescent subway lighting, highly realistic everyday setting, viral TikTok sighting hook, blurring reality. --ar 9:16",
        videoPrompt: "[Use Image as Reference] Raw, shaky subway footage taken from a seated passenger's perspective. The camera zooms in slightly on a beautiful woman across the aisle who suddenly blinks horizontally, revealing glowing irises. She notices the camera and slowly turns her head. Extremely realistic, conspiracy sighting vibe.",
    },
    {
        title: "Fitness Intensity Hook",
        category: "Motivation / Lifestyle",
        imageSrc: "/images/ugc_hook_fitness_1772299726844.png",
        imagePrompt: "A vertical mobile phone photo of a fitness influencer mid-workout, gym setting, looking intense at the camera holding a dumbbell, authentic TikTok workout clip style, slightly gritty lighting. Real life amateur photography. --ar 9:16",
        videoPrompt: "[Use Image as Reference] A high-energy, raw gym video. A fitness creator drops heavy dumbbells to the floor with a loud clang, breathing heavily, and immediately points directly at the camera with an intense, motivating glare. Dynamic camera movement, gritty lighting.",
    },
    {
        title: "Glitch in the Matrix",
        category: "Surreal / Mystery",
        imageSrc: "/images/ugc_hook_surreal_glitch_1772436194107.png",
        imagePrompt: "A vertical raw iPhone photo of a normal sunny city street, looking up at the sky. A flock of birds is perfectly frozen mid-flap in the air, creating a creepy 'glitch in the matrix' effect. Amateur photography, everyday realistic setting, authentic viral TikTok reality-glitch hook. --ar 9:16",
        videoPrompt: "[Use Image as Reference] POV recording from a city street looking up at the sky. The camera pans across the buildings and then stops on a flock of birds completely frozen in mid-air. The person holding the camera mutters 'what the...' as they zoom in. Realistic raw footage, unsettling vibe.",
    },
    {
        title: "Unboxing Surprise",
        category: "E-commerce / Product",
        imageSrc: "/images/ugc_hook_unboxing_1772299739718.png",
        imagePrompt: "A vertical mobile phone photo from a first-person POV, hands ripping open a cardboard package with a bright colorful product inside, authentic user generated content style unboxing hook, slightly blurry motion. Real life amateur photography. --ar 9:16",
        videoPrompt: "[Use Image as Reference] Fast-paced POV video. Hands aggressively rip open a brown box completely destroying the tape, revealing a glowing, highly aesthetically pleasing product box inside. The camera zooms in quickly on the logo. High energy e-commerce unboxing hook.",
    },
    {
        title: "Raw Tears of Joy",
        category: "Raw Emotion",
        imageSrc: "/images/ugc_hook_hero_emotion_1772439258819.png",
        imagePrompt: "A vertical mobile phone photo, extreme close-up of a person's face reacting with overwhelming, tearful, pure joy to something off-camera. The emotion is incredibly raw and contagious. Authentic UGC, slightly imperfect lighting, blurry background, visceral 'stop the scroll' human connection. --ar 9:16",
        videoPrompt: "[Use Image as Reference] A handheld, slightly shaky close-up video of a person bursting into overwhelming tears of joy, covering their mouth in disbelief. Highly infectious genuine emotion, visceral human connection perfectly looping.",
    },
    {
        title: "Subway Glitch Sighting",
        category: "Bizarre / Surreal",
        imageSrc: "/images/ugc_hook_hero_subway_1772439473120.png",
        imagePrompt: "A vertical mobile phone photo, POV inside a normal, brightly lit subway train car. The surreal, scroll-stopping element: three perfectly normal-looking people are inexplicably hanging completely upside down from the overhead handrails, as if gravity is inverted for them, while the rest of the train is normal. Highly realistic amateur photography, bizarre TikTok viral hook, 'glitch in the matrix' aesthetic. --ar 9:16",
        videoPrompt: "[Use Image as Reference] A shaky mobile phone POV inside a train. The camera slowly pans across the car, revealing three people hanging upside down from the handrails, completely still, while the rest of the train passengers act normally. Extremely unsettling, realistic 'glitch in the matrix' footage.",
    },
    {
        title: "The Urban Giant",
        category: "Surreal / Sighting",
        imageSrc: "/images/ugc_hook_surreal_bodybuilder_1772438799626.png",
        imagePrompt: "A vertical raw iPhone photo shot of an unnaturally massive, 7-foot-tall incredibly muscular bodybuilder walking out of a normal grocery store. He is incredibly wide and imposing, dwarfing the regular people around him. Extremely realistic, amateur candid photography, lighting is natural overcast daylight, authentic TikTok viral sighting hook 'is he real?', biologically plausible but shocking. --ar 9:16",
        videoPrompt: "[Use Image as Reference] A shaky, candid smartphone video from across the street. A massive 7-foot tall extremely muscular bodybuilder ducks his head to walk out of a regular grocery store, carrying a tiny-looking bag. People turn around to stare. 'Is he real?' viral sighting footage.",
    },
    {
        title: "Celestial Awe",
        category: "Awe / Aesthetic",
        imageSrc: "/images/ugc_hook_hero_awe_1772439244225.png",
        imagePrompt: "A vertical mobile phone photo, POV of someone standing on a city street at night, looking up in pure awe. Above the city, the clouds have parted to reveal a massive, glowing, hyper-realistic celestial anomaly (like a second neon moon or a tear in the sky). Shaky, amateur photography, viral TikTok 'wait till the end' aesthetic. Extremely beautiful, mysterious, and scroll-stopping. --ar 9:16",
        videoPrompt: "[Use Image as Reference] Handheld street footage at night. The camera points up as the clouds rapidly clear, revealing a colossal, glowing celestial anomaly rotating slowly above the city layout. People in the background are audible gasping. Dazzling, awe-inspiring visual.",
    },
    {
        title: "The Perfect Portrait",
        category: "Surreal / Aesthetic",
        imageSrc: "/images/ugc_hook_surreal_portrait_1772439031997.png",
        imagePrompt: "A vertical raw iPhone photo candid portrait of an incredibly striking, beautiful African American woman with flawless, very dark melanated skin and unnaturally piercing, glowing light crystal-blue eyes. She has a highly athletic, muscular yet curvy 'Latina-style' fitness physique, wearing stylish gym wear. She is walking down a normal sunny street looking directly at the camera. Extremely realistic amateur photography, viral TikTok 'is she real?' sighting aesthetic. --ar 9:16",
        videoPrompt: "[Use Image as Reference] Shaky candid footage of a breathtakingly beautiful dark-skinned woman with piercing blue eyes walking confidently down a sunny street in fitness wear. She notices the camera, smiles slightly, and keeps walking. Extremely high realism, viral 'sighting' aesthetic.",
    },
    {
        title: "Viral Dance Trend",
        category: "Entertainment",
        imageSrc: "/images/ugc_hook_dance_1772299754528.png",
        imagePrompt: "A vertical mobile phone photo of two Gen Z creators laughing while doing a viral TikTok dance move in a messy bedroom, authentic neon LED lighting, slightly blurry motion, high energy user generated content. Real life amateur photography. --ar 9:16",
        videoPrompt: "[Use Image as Reference] A high-energy, slightly messy bedroom lit by neon LEDs. Two creators flawlessly execute a fast-paced, complex viral dance routine, laughing midway through. The camera is slightly handheld, adding to the authentic, high-engagement UGC feel.",
    },
    {
        title: "Podcast Hot Take",
        category: "Education / Interview",
        imageSrc: "/images/ugc_hook_podcast_1772298899556.png",
        imagePrompt: "A vertical mobile phone photo of a person speaking passionately into a professional podcast microphone, dark studio setting, dramatic lighting highlighting their face, intense expression, authentic 'hot take' viral clip style. Real life amateur photography. --ar 9:16",
        videoPrompt: "[Use Image as Reference] A close-up studio shot of a podcast guest leaning aggressively into the microphone, wildly gesturing with their hands as they deliver a controversial, passionate 'hot take'. The camera zooms in slightly for dramatic effect. High-retention interview segment.",
    },
    {
        title: "The Falling Tower",
        category: "Cinematic B-roll",
        imageSrc: "/images/ugc_hook_broll_jenga_1772440864608.png",
        imagePrompt: "A vertical high-quality cinematic b-roll still of a tall wooden Jenga tower perfectly captured in the split second it begins to collapse. Pieces of wood are suspended in mid-air. Shallow depth of field, blurred background of a modern office, dramatic lighting. Visual metaphor for overwhelm, fragile systems, impending failure. High-end stock footage style. --ar 9:16",
        videoPrompt: "[Use Image as Reference] A slow-motion, highly cinematic shot of a towering Jenga block structure collapsing. The blocks tumble gracefully in mid-air, spinning as they fall. The background remains blurred, keeping the focus entirely on the chaotic collapse. Extremely high-quality B-roll.",
    },
    {
        title: "Edge of the City",
        category: "Extreme / Adrenaline",
        imageSrc: "/images/ugc_hook_hero_vertigo_real_1772440785189.png",
        imagePrompt: "A vertical raw mobile phone POV video still looking straight down from the edge of a rusty, high crane beam. Below is a dizzying, terrifying drop down to a very realistic, normal modern sunny city street with tiny cars and people. The toe of a worn sneaker is barely visible at the bottom edge. Authentic amateur TikTok parkour/urban exploration aesthetic. Extreme vertigo, breathtaking height, photorealistic, no sci-fi elements, looks completely real. --ar 9:16",
        videoPrompt: "[Use Image as Reference] Shaky POV footage looking straight down from an impossibly high, rusty construction beam. The camera pans slightly, revealing the terrifying, dizzying drop to the realistic city streets far below. A sneaker toe inches closer to the edge. Intense vertigo effect.",
    },
    {
        title: "Unexpected Shock",
        category: "Reaction",
        imageSrc: "/images/ugc_hook_reaction_1772298870599.png",
        imagePrompt: "A vertical mobile phone photo, extreme close up of a person's face showing intense, genuine shock, eyes wide open, covering mouth with hand, authentic user generated content style, slightly blurry motion, vibrant lighting. Real life amateur photography. --ar 9:16",
        videoPrompt: "[Use Image as Reference] A handheld, shaky close-up video of a person throwing their hands up to their mouth in complete, genuine disbelief and shock. Their eyes widen dramatically. Highly authentic reaction footage, scroll-stopping emotion.",
    },
    {
        title: "Extreme Sports Wipeout",
        category: "Sports / Action",
        imageSrc: "/images/ugc_hook_shock_sports_1772300476311.png",
        imagePrompt: "A vertical mobile phone photo capturing the exact moment of a spectacular wipeout in an extreme sport (e.g., skateboarding, snowboarding), high action, dust/snow flying, authentic user generated content style, slightly blurry motion. Real life amateur photography. --ar 9:16",
        videoPrompt: "[Use Image as Reference] Fast-paced action video tracking an extreme sports athlete moments before a spectacular wipeout. The camera shakes as they lose balance, ending abruptly. Highly visceral, adrenaline-fueled sports footage.",
    },
    {
        title: "Street Chaos",
        category: "Shocking / Street",
        imageSrc: "/images/ugc_hook_shock_street_1772300489824.png",
        imagePrompt: "A vertical mobile phone photo capturing a completely unexpected, chaotic, or bizarre event happening on a normal city street in broad daylight, authentic user generated content style, raw, unedited look. Real life amateur photography. --ar 9:16",
        videoPrompt: "[Use Image as Reference] Raw street footage shot on a smartphone. A sudden, bizarre event unfolds rapidly in the middle of a normal city street. The person filming jerks the camera in surprise. Chaotic, authentic 'what did I just watch' viral aesthetic.",
    }
];

export default function LibraryPage() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-[#020202] pt-32 pb-24">
                {/* Header Section */}
                <div className="container mx-auto px-6 mb-16 text-center max-w-3xl">
                    <h1 className="text-5xl font-black text-white tracking-tight mb-6">
                        The Prompt <span className="text-primary">Library.</span>
                    </h1>
                    <p className="text-xl text-white/60 font-light leading-relaxed">
                        Browse our curated collection of high-retention viral hooks. Copy the exact prompts used to generate the base images and the cinematic AI video motion.
                    </p>
                    <div className="mt-8 flex justify-center">
                        <Link href="/#waitlist" className="h-12 px-8 flex items-center justify-center text-sm bg-gradient-to-r from-primary to-pink-600 hover:from-primary/90 hover:to-pink-600/90 rounded-full font-bold text-white shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-transform hover:scale-105">
                            Join Waitlist as Early Adopter
                        </Link>
                    </div>
                </div>

                {/* Grid Section */}
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                        {hooksData.map((hook, i) => (
                            <LibraryCard key={i} {...hook} />
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
