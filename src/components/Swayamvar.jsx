import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Swayamvar = () => {
    const sectionRef = useRef(null);
    const leftPillarRef = useRef(null);
    const rightPillarRef = useRef(null);
    const textRef = useRef(null);
    const bgImageRef = useRef(null);

    useGSAP(() => {
        // Parallax pillars moving outward and up
        gsap.to(leftPillarRef.current, {
            x: -50,
            y: -20,
            scale: 1.1,
            ease: 'none',
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });

        gsap.to(rightPillarRef.current, {
            x: 50,
            y: -20,
            scale: 1.1,
            ease: 'none',
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });

        // Text fades and translates up
        gsap.to(textRef.current, {
            opacity: 0,
            y: -50,
            ease: 'none',
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'center top',
                scrub: 0.5
            }
        });

        // Background subtle zoom
        gsap.to(bgImageRef.current, {
            scale: 1.1,
            y: 50,
            ease: 'none',
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        });

    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} id="swayamvar" className="flex h-screen w-full items-center justify-center overflow-hidden relative">
            {/* Layer 1: Background (Deepest) */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-swayamvar-gold/30 to-black/60 mix-blend-multiply z-10"></div>
                <div ref={bgImageRef} className="absolute inset-0 scale-[1.05] origin-center will-change-transform">
                    <img
                        alt="Misty golden forest clearing with sunbeams filtering through ancient trees"
                        className="h-full w-full object-cover opacity-90"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3y7OxurXI3dQb8AXXDhPolHXBoLwfJ8LDLjjY3TrRpjHNi3obCIwqtdqR0KRywZIzs1atEVcDFv7sv2_ODBG_v5zy6O2mcJiojf6tWk-BXSLjz4TUHP-SeXsLgRHsE8zzwyXXFbkY80ePDcEqr1OGlDqczMFDbjb9sYdL9G-p3JZPN6f3PL0fbGaysTIi5mycyN7ik3kBK3B7f7coIQz3m6slzv515xvnTuR2xya0UEy3r9w9oUYX3E3-VccUfApE_xsCHrRMNx7d"
                    />
                </div>
            </div>

            {/* Layer 2: Midground (Subject) */}
            <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                <div className="relative w-[300px] h-[450px] md:w-[600px] md:h-[800px] opacity-80 mix-blend-overlay mt-12 md:mt-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-swayamvar-gold via-transparent to-transparent opacity-50"></div>
                    <img
                        alt="Ethereal silhouette of a woman in traditional attire facing a forest clearing"
                        className="w-full h-full object-contain object-bottom drop-shadow-2xl"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6vvo5avXCXn76tWTg4e8GfjkZEnEOuZl7HaooexvnpWGPqBW5JdBBvqTqCmcJrDbNzlB9w3s5FazWrk56gHZHzO7gD-j0pOY6I4tnByVCpA9j3LXJJ8KDHFBFRjDP8MaJdIU-Oc94Vvw2YXiXshtkD2rVthNgPGSNoc5AJ8-p1e6zePGDJAdXK5sNadw6nBVIPMVmerWAYjvurBe4OiRT5f7Cq3C9kvsMgtB6192heJRO08_RpkApePsQFyGYK4EI4q1_4iWawAqC"
                        style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
                    />
                </div>
            </div>

            {/* Layer 3: Text Content (Floating) */}
            <div className="relative z-20 text-center flex flex-col items-center justify-center px-4 mt-auto mb-32 md:mb-0 md:mt-0">
                <div ref={textRef} className="animate-fade-up delay-2000 flex flex-col items-center gap-4 md:gap-6">
                    <span className="font-ui text-xs md:text-sm tracking-[0.3em] text-swayamvar-light/80 uppercase mb-2">Chapter I</span>
                    <h1 className="font-display text-5xl md:text-7xl lg:text-9xl text-off-white drop-shadow-lg leading-tight tracking-tight">
                        The Swayamvar
                    </h1>
                    <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-swayamvar-gold to-transparent opacity-70 my-2 md:my-4"></div>
                    <p className="font-body text-lg md:text-xl lg:text-2xl text-swayamvar-light font-light italic tracking-wide max-w-lg mx-auto leading-relaxed drop-shadow-md">
                        "Where souls recognize their reflection"
                    </p>
                </div>
            </div>

            {/* Layer 4: Foreground (Closest) */}
            <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                {/* Left Pillar */}
                <div ref={leftPillarRef} className="absolute -left-10 md:-left-20 -bottom-10 md:-bottom-20 h-[110%] md:h-[120%] w-[50%] md:w-[30%] opacity-90 blur-[4px] md:blur-[6px] transform transition-transform duration-1000 ease-out hover:translate-x-[-20px] will-change-transform">
                    <img
                        alt="Out of focus floral arrangement with marigolds and jasmine in foreground"
                        className="h-full w-full object-cover object-right"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKChfivVHySDuI6VgluN-hOQWBk-A8bInF55f6ZMQvo9A60ylsALMBCOeFWpn4UUnNaygQHgkAaw0yvuWUbTGkTZPg6KKqLv4GWvwaFp_ia-3GFWgG_wGjx0A909AGsUMS3KJmRcY_HdSbwH0otGPfdF-I3wj47iZGmpwGgu18BeDljuFO_26APlr7chIW7FXdF0XVpLLDj-pkcxf5Fe75NBT09L6j6LXhhHo-UM292BxVvDLtNF8bwRNlgPVvOthNYpUNrJaN6UY6"
                        style={{ maskImage: 'linear-gradient(to right, black, transparent)', WebkitMaskImage: 'linear-gradient(to right, black, transparent)' }}
                    />
                </div>
                {/* Right Pillar */}
                <div ref={rightPillarRef} className="absolute -right-10 md:-right-20 -bottom-10 md:-bottom-20 h-[110%] md:h-[120%] w-[50%] md:w-[30%] opacity-90 blur-[4px] md:blur-[6px] transform transition-transform duration-1000 ease-out hover:translate-x-[20px] will-change-transform">
                    <img
                        alt="Out of focus floral garland hanging in foreground"
                        className="h-full w-full object-cover object-left"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0bt4j7rV9zZJdRG8gMLFkZ45I40K3DqYrVIVlwGYZkgy16WMlOS0neFyu-tCc5JIHNBrc8SMj2W2d-07wc5QvaBLc-sgHj1qr1hli-wzPGj6E3SCxyBBQgkOXq0GJ7JWGnBX70minFq2wNROjB6x3fYg5tuKnOqIoUE6lTN6WaHWPpcjuwvpYKT5fyLiV1mKJ8LcKWPd23aUvCUUDc1N6jwxwaIbAaRw87NW8VHyBfFYZ_iUdqhgTYgpotjbS8b98yau0W_lSI-je"
                        style={{ maskImage: 'linear-gradient(to left, black, transparent)', WebkitMaskImage: 'linear-gradient(to left, black, transparent)' }}
                    />
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-40 animate-fade-up delay-2000 hidden md:block">
                <div className="flex flex-col items-center gap-2 opacity-60">
                    <span className="font-ui text-[10px] tracking-[0.2em] uppercase text-off-white">Begin Journey</span>
                    <div className="h-8 md:h-12 w-[1px] bg-gradient-to-b from-off-white to-transparent"></div>
                </div>
            </div>

            {/* Light Rays / Atmosphere */}
            <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-swayamvar-gold/10 via-transparent to-transparent mix-blend-screen"></div>
        </section>
    );
};

export default Swayamvar;
