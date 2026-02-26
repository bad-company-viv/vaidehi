import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Vanvaas = () => {
    const sectionRef = useRef(null);
    const sceneIndicatorRef = useRef(null);
    const mainHeadingRef = useRef(null);
    const narrativeRef = useRef(null);
    const midgroundRef = useRef(null);

    useGSAP(() => {
        gsap.fromTo(sceneIndicatorRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.5, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' } }
        );

        gsap.fromTo(mainHeadingRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.5, delay: 0.3, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' } }
        );

        gsap.fromTo(narrativeRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.5, delay: 0.6, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' } }
        );

        // Parallax the central glow and footprints
        gsap.to(midgroundRef.current, {
            y: -150,
            ease: 'none',
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });

    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} id="vanvaas" className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center font-body text-[#FDF8F0] bg-[#2F3A2A]">
            {/* Background Layer: Deep Forest */}
            <div className="absolute inset-0 z-0 scale-105 pointer-events-none">
                <img
                    alt="Deep mystical forest with dappled light filtering through dense trees"
                    className="w-full h-full object-cover opacity-60 mix-blend-multiply"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAd06MWwt2jtefTSGng5SkcssqaTGizSCy2RN-uwys-wEFeN3yD0zA03ppPJ1ecgiI_GMJNyWu0uZv6j1NtPm4sOvO75Av4YpEqkYbRUh-KsKsF7uQ3jsH1XjW0xr7BvU3B-1bVkXQlnofvm0k7LkpCEt73p1wW0NsbT5NifsH_d8N7eiB45yiEIllrOnmxB7rmwRUQXhswmP3O3Pi33OJw8JXgTJ9OhCqPYDjPpy1Ge2H6O41KpvSsCO837dNauI6mCuw_0jwYiaiJ"
                />
                {/* Gradient Overlay for Mood */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#2F3A2A]/90 via-[#4A5D44]/40 to-[#2F3A2A]/90 mix-blend-multiply"></div>
            </div>
            {/* God Rays Effect */}
            <div className="absolute inset-0 z-10 pointer-events-none mix-blend-soft-light" style={{ background: 'radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.15) 0%, rgba(74, 93, 68, 0) 60%)' }}></div>

            {/* Midground Layer: The Path & Footprints */}
            <div ref={midgroundRef} className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none translate-y-20 opacity-80 will-change-transform">
                {/* Simulated Path Highlight */}
                <div className="w-[400px] h-full bg-gradient-to-t from-[#6b583e] via-transparent to-transparent opacity-20 blur-3xl transform -skew-x-12"></div>
                {/* Floating Interaction Elements (Footprints visual cue) */}
                <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 z-20 opacity-30 pointer-events-none mix-blend-soft-light">
                    <div className="flex gap-8 transform rotate-6">
                        <span className="material-symbols-outlined text-6xl text-black rotate-12">footprint</span>
                        <span className="material-symbols-outlined text-5xl text-black -rotate-6 translate-y-12">footprint</span>
                    </div>
                </div>
            </div>

            {/* Foreground Elements: Tropical Leaves (Blurred for Depth) */}
            <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                {/* Left Leaf Cluster */}
                <div
                    className="absolute -left-20 -bottom-20 w-[600px] h-[800px] blur-[3px] transition-transform duration-1000 ease-out origin-bottom-left"
                    style={{ animation: 'sway-left 8s ease-in-out infinite' }}
                >
                    <img
                        alt="Abstract close-up of dark tropical monstera leaf texture"
                        className="w-full h-full object-cover rounded-tr-[100px] opacity-90 brightness-50 contrast-125 rotate-45 transform scale-150"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSxtiCNSUYH7qZJDK8FSgPHSmoIQZ1LaAU5DzyH-bAVmDt8vXQTu7_Od8ig9tYwF2DkCpj56XC7J2l0hv45I6TkdLwsW7YvCmWmxepFPEtp6haxAKoUk3iC08VyTVnQr9EfvtoPIv84zlbbXD_G4GuEBEnPt3M9JYUryqdWPm24j9GfeECMKqMgMy9Is9ZwJIWUrf8f7J1vH_9gmAy9Q3w48Wn69h7qEyOZV9rclqYTXJk4i2Ejzk6mq8yMIgYUOUQpimIrdpAEoFV"
                    />
                </div>
                {/* Right Leaf Cluster */}
                <div
                    className="absolute -right-20 -bottom-40 w-[700px] h-[900px] blur-[4px] transition-transform duration-1000 ease-out origin-bottom-right"
                    style={{ animation: 'sway-right 9s ease-in-out infinite' }}
                >
                    <img
                        alt="Abstract close-up of palm leaf silhouette against dark background"
                        className="w-full h-full object-cover rounded-tl-[100px] opacity-90 brightness-50 contrast-125 -rotate-45 transform scale-150"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7tt9WPB0Jmh-N9LWJ9fvYU6u4wz5U01N4wPxfXaNmf1PKCnmL_pEFGWiU_FVy4IndG6aX1eLq52cInw6VwLX7Lt1qe4jyWPqvqF-lRPd2-zkzP4FPYGpqYcsNuoIMJ0dnXaO6hdXg0d2MTiFAcuRZzwNYUNznMLKPgI7cz3aDIU1MoHgaEmOqN-sG2vRo7CLl10-yMbLXCE0b33nBaYpTgeGxYgV6oWIvE_ufIm_nhiukFHi861X3o1BJZGCtOdhqRyxvZxgcXABn"
                    />
                </div>
                {/* Top Vignette Leaves */}
                <div className="absolute top-0 w-full h-64 bg-gradient-to-b from-[#2F3A2A] via-transparent to-transparent opacity-90"></div>
            </div>

            {/* Vignette Overlay */}
            <div className="absolute inset-0 z-20 pointer-events-none" style={{ background: 'radial-gradient(circle, transparent 40%, #1a2216 100%)' }}></div>

            {/* Content Layer: Typography & Narrative */}
            <div
                className="relative z-40 flex flex-col items-center justify-center text-center max-w-4xl px-6"
                style={{ animation: 'float-text 6s ease-in-out infinite' }}
            >
                {/* Scene Indicator */}
                <div ref={sceneIndicatorRef} className="mb-8 opacity-0">
                    <span className="font-ui text-xs tracking-[0.3em] uppercase text-[#D4A056]/80 border-b border-[#D4A056]/30 pb-2">
                        Scene IV: The Forest of Exile
                    </span>
                </div>

                {/* Main Heading */}
                <h1 ref={mainHeadingRef} className="font-display text-6xl md:text-8xl lg:text-9xl text-[#FDF8F0] mb-6 opacity-0 tracking-wide leading-none" style={{ textShadow: '0 0 20px rgba(253, 248, 240, 0.3)' }}>
                    Vanvaas
                </h1>

                {/* Narrative Body */}
                <div ref={narrativeRef} className="max-w-xl mx-auto opacity-0">
                    <p className="font-body text-xl md:text-2xl text-[#FDF8F0]/90 font-light leading-relaxed italic mb-8">
                        "Stripped of the palace, we found the kingdom in each other. <br className="hidden md:block" /> Strength is not force; it is the quiet step taken together."
                    </p>
                    <p className="font-ui text-sm tracking-[0.15em] text-[#D4A056]/60 uppercase">
                        In the wild, we build our own temple
                    </p>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 z-40 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                <span className="font-ui text-[10px] tracking-[0.2em] uppercase text-white">The Path Continues</span>
                <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent relative overflow-hidden">
                    <div className="absolute top-0 w-full h-1/2 bg-white animate-slideDown"></div>
                </div>
            </div>
        </section>
    );
};

export default Vanvaas;
