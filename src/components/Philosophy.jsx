import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Philosophy = () => {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const textBlocksRef = useRef([]);

    const addToRefs = (el) => {
        if (el && !textBlocksRef.current.includes(el)) {
            textBlocksRef.current.push(el);
        }
    };

    useGSAP(() => {
        gsap.fromTo(headerRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.5, ease: 'power3.out', scrollTrigger: { trigger: headerRef.current, start: 'top 80%' } }
        );

        textBlocksRef.current.forEach((block, index) => {
            gsap.fromTo(block,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.5, ease: 'power3.out', scrollTrigger: { trigger: block, start: 'top 85%' } }
            );
        });
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} id="philosophy" className="relative w-full overflow-x-hidden flex flex-col bg-[#FAF7F2] font-body">

            {/* Top Navigation Frame */}
            <div className="w-full z-50 flex items-center justify-between px-8 py-8 md:px-12 pointer-events-none sticky top-0 bg-[#FAF7F2]/90 backdrop-blur-sm shadow-sm border-b border-[#EADDCE]">
                <div className="flex items-center gap-3 text-[#B03131]">
                    <span className="material-symbols-outlined text-[20px]">temple_hindu</span>
                    <span className="font-display text-lg tracking-[0.25em] font-black uppercase tracking-widest text-[#B03131] drop-shadow-sm">VAIDEHI</span>
                </div>
                <div className="hidden md:flex items-center gap-4 text-[#B03131] font-ui text-[10px] tracking-[0.2em] uppercase font-bold pointer-events-auto cursor-pointer">
                    <span className="material-symbols-outlined text-[20px]">menu</span>
                    Menu
                </div>
            </div>

            {/* Main Content Area */}
            <main className="w-full max-w-5xl mx-auto flex flex-col items-center py-20 px-6 flex-grow z-20">

                {/* Header Section */}
                <div ref={headerRef} className="flex flex-col items-center mb-16 opacity-0">
                    <div className="flex items-center gap-4 text-[#C1A36A] mb-8">
                        <span className="w-12 h-px bg-[#C1A36A]/50"></span>
                        <span className="font-ui text-[9px] tracking-[0.3em] font-bold uppercase">Philosophy</span>
                        <span className="w-12 h-px bg-[#C1A36A]/50"></span>
                    </div>

                    <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-[#A62727] text-center leading-none tracking-tight flex flex-col">
                        <span>The Sacred</span>
                        <span className="italic font-light mt-2">Thread</span>
                    </h1>
                </div>

                {/* Editorial Text Block */}
                <div className="max-w-3xl w-full flex flex-col items-center text-center space-y-10 mb-20">
                    <p ref={addToRefs} className="text-lg md:text-xl font-light leading-loose text-[#5A554A] flex flex-col items-start gap-1 opacity-0">
                        <span className="block drop-shadow-sm">
                            <span className="font-display text-6xl md:text-8xl text-[#D0AB51] leading-[0.5] float-left mr-4 mt-4 inline-block font-bold">W</span>
                            e believe that true luxury is not merely worn; it is inhabited. In the quiet hours before the dawn, when the world is still holding its breath, the artisan begins their meditation. The thread is not just spun cotton or silk; it is a lineage of patience passed down through generations of hands that have known the rhythm of the loom as intimately as the beating of their own hearts. Every garment we create is a vessel for this silent prayer, a tangible memory of the hands that shaped it.
                        </span>
                    </p>
                    <p ref={addToRefs} className="text-lg md:text-xl font-light leading-loose text-[#5A554A] opacity-0">
                        Our philosophy, <em>Tapasya</em>, is the art of disciplined devotion. We reject the fleeting tempo of the modern world in favor of the eternal cadence of heritage. Just as Sita’s devotion was unwavering, our commitment to the craft is absolute. We use light not just to illuminate the fabric, but to reveal the soul within it—the golden sheen of zari that catches the firelight, the deep crimson of sindoor that speaks of auspicious beginnings.
                    </p>
                    <p ref={addToRefs} className="text-lg md:text-xl font-light leading-loose text-[#5A554A] opacity-0">
                        To wear VAIDEHI is to wrap yourself in a story that began centuries ago. It is an invitation to pause, to breathe, and to honor the sacred transition from individual to union. We do not just design for the wedding day; we design for the legacy you will leave behind. In every fold, a promise; in every shimmering thread, a blessing for the journey ahead.
                    </p>
                </div>

                {/* Designer Signature Element */}
                <div ref={addToRefs} className="flex flex-col items-center mb-16 opacity-0">
                    <div className="w-32 h-16 mb-4 flex items-center justify-center relative">
                        {/* Abstract scribble imitating the handwritten designer signature */}
                        <svg viewBox="0 0 100 50" fill="none" className="w-full h-full drop-shadow-sm">
                            <path d="M 20 30 C 10 10, 30 10, 40 30 C 50 50, 70 50, 60 30 C 50 10, 70 10, 80 30" stroke="#A62727" strokeWidth="1.5" strokeLinecap="round" />
                            <path d="M 10 40 Q 50 50 90 35" stroke="#D0AB51" strokeWidth="0.5" opacity="0.8" />
                        </svg>
                    </div>
                    <span className="font-ui text-[9px] tracking-[0.2em] uppercase text-[#888378] font-medium">The Designer</span>
                </div>

                {/* Main CTA Button */}
                <div ref={addToRefs} className="flex flex-col items-center opacity-0">
                    <button className="bg-[#A62727] text-white font-ui text-xs tracking-[0.3em] font-medium uppercase px-16 py-5 shadow-lg hover:bg-[#8A1A1A] transition-colors flex items-center gap-3">
                        Weave Your Story
                        <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </button>
                    <span className="font-body italic text-[#888378] text-sm mt-4">Begin your consultation for the upcoming season.</span>
                </div>
            </main>



            {/* Structured Footer */}
            <footer className="bg-[#201817] text-[#D8D2C9] pt-24 pb-12 px-8 md:px-20 font-ui">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-16 mb-24">

                    <div className="flex flex-col max-w-sm">
                        <div className="flex items-center gap-3 mb-6 text-white font-display text-2xl font-bold tracking-[0.2em] uppercase">
                            <span className="material-symbols-outlined text-[#D0AB51]">temple_hindu</span>
                            VAIDEHI
                        </div>
                        <p className="text-xs leading-relaxed text-[#948F86] font-body mb-8">
                            Retelling the sacred union through the lens of luxury couture. Where light meets legacy.
                        </p>
                        <div className="flex gap-6 font-medium text-xs tracking-wider">
                        </div>
                    </div>


                </div>

                <div className="max-w-6xl mx-auto border-t border-[#3B3532] pt-8 flex justify-between text-[10px] text-[#716C66] tracking-wider uppercase font-medium">
                    <span>© 2026 VAIDEHI. All rights reserved.</span>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white">Privacy</a>
                        <a href="#" className="hover:text-white">Terms</a>
                    </div>
                </div>
            </footer>
        </section>
    );
};

export default Philosophy;
