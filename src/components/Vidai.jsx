import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Vidai = () => {
    const sectionRef = useRef(null);
    const text1Ref = useRef(null);
    const text2Ref = useRef(null);
    const doliRef = useRef(null);

    // Generate petals programmatically mapped to the exact CSS from Stitch
    const petals = [
        { size: 'w-3 h-3', left: '10%', dur: '8s', del: '0s' },
        { size: 'w-4 h-4', left: '20%', dur: '12s', del: '2s' },
        { size: 'w-2 h-2', left: '35%', dur: '10s', del: '4s' },
        { size: 'w-5 h-5', left: '50%', dur: '15s', del: '1s' },
        { size: 'w-3 h-3', left: '65%', dur: '9s', del: '3s' },
        { size: 'w-4 h-4', left: '80%', dur: '13s', del: '5s' },
        { size: 'w-2 h-2', left: '90%', dur: '11s', del: '0.5s' },
        { size: 'w-3 h-3', left: '15%', dur: '14s', del: '6s' },
        { size: 'w-4 h-4', left: '40%', dur: '10s', del: '7s' },
        { size: 'w-2 h-2', left: '70%', dur: '16s', del: '2.5s' }
    ];

    useGSAP(() => {
        gsap.fromTo(text1Ref.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.5, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' } }
        );

        gsap.fromTo(text2Ref.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.5, delay: 0.5, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' } }
        );

        // Doli subtle zoom in as we scroll
        gsap.to(doliRef.current, {
            scale: 1.05,
            y: -50,
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });

    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} id="vidai" className="relative w-full h-screen overflow-hidden text-off-white bg-night-shadow">
            {/* Background Layer: Deep Vermillion Gradient & Noise */}
            <div className="absolute inset-0 z-0 bg-gradient-to-b from-vermillion via-[#5a1010] to-night-shadow"></div>

            {/* Vignette & Lighting */}
            <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,_transparent_0%,_#2B0A0A_90%)] opacity-80 pointer-events-none"></div>
            <div className="absolute inset-0 z-10 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 0%, rgba(255,200,150,0.15) 0%, rgba(0,0,0,0) 60%)' }}></div>

            {/* Content Container */}
            <div className="relative z-20 w-full h-full flex flex-col items-center justify-center px-4">

                {/* Midground: The Palanquin Silhouette */}
                <div className="absolute w-full h-full flex items-center justify-center opacity-90 transition-transform duration-[2000ms] ease-out hover:scale-100">
                    <div ref={doliRef} className="relative w-64 h-48 md:w-96 md:h-64 opacity-60 mix-blend-multiply drop-shadow-2xl scale-[0.95] will-change-transform">
                        <img
                            alt="Doli Silhouette"
                            className="w-full h-full object-contain grayscale brightness-50 contrast-125 mask-image-gradient-b"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPCHgpn9nzvLgreFf6J03-Pt20pohvo26UU4oky4pTBN5B6le4TmLt0tNHOwcbR1M6oMGd3gHvb4lxmfTNFB0hOL30MYiDcqe7MAGw6SD3bbGtDYmhAqeNnerOd4Av5vrMTmM0HmT2i77JXAkdVrRJmcGztIegYyIJZqI2ZAHjPD7rm_f3hAXOwnDHkwcyeqnbqGhNcQkmXQD42K5LCgR_ft0mZA6KtUHa2HtI7Iek1omWW21Slqjm9igemZ7ib1b0fe6ybmycqlzl"
                            style={{ WebkitMaskImage: 'radial-gradient(black 40%, transparent 70%)', maskImage: 'radial-gradient(black 40%, transparent 70%)' }}
                        />
                    </div>
                </div>

                {/* Foreground: Marigold Petals (Reverse Gravity) */}
                <div aria-hidden="true" className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                    {petals.map((p, i) => (
                        <div
                            key={i}
                            className={`absolute rounded-[50%_0_50%_50%] opacity-70 blur-[0.5px] animate-float-up ${p.size}`}
                            style={{
                                left: p.left,
                                animationDuration: p.dur,
                                animationDelay: p.del,
                                backgroundColor: i % 2 !== 0 ? '#FF8C00' : '#FFA500' // Alternating marigold colors
                            }}
                        ></div>
                    ))}
                    {/* Blurry foreground petals for depth */}
                    <div className="absolute bg-[#FFA500] rounded-[50%_0_50%_50%] animate-float-up w-8 h-8 left-[5%] blur-[2px] opacity-40 z-40" style={{ animationDuration: '7s', animationDelay: '1s' }}></div>
                    <div className="absolute bg-[#FF8C00] rounded-[50%_0_50%_50%] animate-float-up w-10 h-10 left-[95%] blur-[3px] opacity-40 z-40" style={{ animationDuration: '8s', animationDelay: '0s' }}></div>
                </div>

                {/* Typography Layer */}
                <div className="relative z-40 text-center flex flex-col items-center gap-8 max-w-4xl mx-auto">
                    <div ref={text1Ref} className="flex flex-col items-center gap-4 opacity-0">
                        <span className="text-primary/80 font-ui text-xs md:text-sm tracking-[0.3em] uppercase border-b border-primary/30 pb-2">
                            Chapter III
                        </span>
                        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-off-white leading-[1.1] tracking-wide drop-shadow-lg">
                            To leave is<br /> <span className="italic font-body font-light text-primary/90">to begin</span>
                        </h1>
                    </div>

                    <div ref={text2Ref} className="max-w-md text-center opacity-0">
                        <p className="font-body text-xl md:text-2xl text-off-white/80 font-light leading-relaxed">
                            The palanquin rises. A heavy heart surrenders to the rhythm of destiny, as the familiar fades into memory and the unknown calls with a quiet, sacred voice.
                        </p>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 opacity-60">
                    <span className="text-[10px] font-ui uppercase tracking-[0.2em] text-off-white">The Journey Continues</span>
                    <div className="h-12 w-[1px] bg-gradient-to-b from-off-white to-transparent"></div>
                </div>
            </div>

            {/* Decorative Elements: Corner Ornaments */}
            <div className="absolute top-24 left-4 md:left-10 z-20 opacity-30 mix-blend-overlay pointer-events-none">
                <svg className="text-primary" fill="none" height="100" viewBox="0 0 100 100" width="100" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 0V100H2V2H100V0H0Z" fill="currentColor"></path>
                </svg>
            </div>
            <div className="absolute bottom-4 right-4 md:right-10 z-20 opacity-30 mix-blend-overlay pointer-events-none rotate-180">
                <svg className="text-primary" fill="none" height="100" viewBox="0 0 100 100" width="100" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 0V100H2V2H100V0H0Z" fill="currentColor"></path>
                </svg>
            </div>
        </section>
    );
};

export default Vidai;
