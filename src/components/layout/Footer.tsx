import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t border-white/5 py-6 md:py-0 bg-black">
            <div className="container mx-auto px-6 flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
                <div className="flex flex-col items-center gap-4 md:flex-row md:gap-2">
                    <p className="text-center text-sm leading-loose text-white/50 md:text-left">
                        Built by Hookframe. The viral potential in every frame.
                    </p>
                </div>
                <div className="flex items-center gap-6 text-sm text-white/50">
                    <Link href="#" className="hover:text-white transition-colors">Terms</Link>
                    <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
                </div>
            </div>
        </footer>
    );
}
