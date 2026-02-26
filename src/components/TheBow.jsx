import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const TheBow = () => {
    const sectionRef = useRef(null);
    const bowRef = useRef(null);
    const textGroupRef = useRef(null);

    useGSAP(() => {
        // Animate the Bow SVG rising up when scrolled into view
        gsap.fromTo(bowRef.current,
            { y: 150, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1.5,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 60%',
                }
            }
        );

        // Animate the Text fading and rising up with a stagger
        gsap.fromTo(textGroupRef.current.children,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 50%',
                }
            }
        );
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} id="thebow" className="relative w-full h-screen min-h-[800px] overflow-hidden flex flex-col justify-center">
            {/* Background Gradient Layer (Dynamic Saffron Atmosphere) */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-[#D96C2C] via-[#91320d] to-[#211611] z-0"></div>

            {/* God Ray / Heat Haze Effect */}
            <div className="absolute bottom-0 left-[-20%] w-[100vw] h-[100vh] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#ffaa4533] to-transparent opacity-60 mix-blend-screen pointer-events-none animate-pulse-glow z-0"></div>

            {/* Floating Dust Particles (Simulated with CSS) */}
            <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
                <div className="absolute bottom-[10%] left-[20%] w-1 h-1 bg-orange-200 rounded-full animate-[float_6s_ease-in-out_infinite] opacity-0 text-white"></div>
                <div className="absolute bottom-[30%] left-[50%] w-1.5 h-1.5 bg-orange-100 rounded-full animate-[float_8s_ease-in-out_1s_infinite] opacity-0 text-white"></div>
                <div className="absolute bottom-[15%] left-[70%] w-1 h-1 bg-red-200 rounded-full animate-[float_7s_ease-in-out_2s_infinite] opacity-0 text-white"></div>
                <div className="absolute bottom-[40%] left-[10%] w-2 h-2 bg-orange-50 blur-[1px] rounded-full animate-[float_9s_ease-in-out_0.5s_infinite] opacity-0 text-white"></div>
                <div className="absolute bottom-[20%] left-[80%] w-1 h-1 bg-yellow-100 rounded-full animate-[float_5s_ease-in-out_3s_infinite] opacity-0 text-white"></div>
                <div className="absolute top-[40%] right-[20%] w-1 h-1 bg-orange-200 rounded-full animate-[float_10s_ease-in-out_1.5s_infinite] opacity-0 text-white"></div>
            </div>

            {/* Content Grid */}
            <div className="relative z-20 w-full h-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 px-6 md:px-12 lg:px-24 pb-12 lg:pb-0">
                {/* Left Side: The Bow Silhouette (Visual Anchor) */}
                <div className="lg:col-span-7 flex items-end justify-center lg:justify-start relative h-full order-2 lg:order-1">
                    <div className="relative w-full max-w-3xl transform translate-y-12 lg:translate-x-[-10%] opacity-90 mix-blend-multiply lg:mix-blend-normal lg:opacity-100">
                        <svg ref={bowRef} className="w-full h-auto drop-shadow-2xl opacity-0" data-alt="Silhouette of the massive ancient Shiv Dhanush bow rising from the saffron mist, textured and formidable" fill="none" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <linearGradient id="bowGradient" x1="0%" x2="100%" y1="100%" y2="0%">
                                    <stop offset="0%" style={{ stopColor: '#381a0e', stopOpacity: 1 }}></stop>
                                    <stop offset="100%" style={{ stopColor: '#5c230d', stopOpacity: 1 }}></stop>
                                </linearGradient>
                                <filter id="textureFilter">
                                    <feTurbulence baseFrequency="0.05" numOctaves="3" result="noise" type="fractalNoise"></feTurbulence>
                                    <feComposite in="noise" in2="SourceGraphic" operator="in" result="composite"></feComposite>
                                    <feColorMatrix in="composite" result="colorNoise" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.5 0"></feColorMatrix>
                                    <feBlend in="SourceGraphic" in2="colorNoise" mode="multiply"></feBlend>
                                </filter>
                            </defs>
                            <path d="M50,600 C150,450 300,350 500,500 C600,580 700,450 780,300 C720,280 650,250 600,280 C650,320 620,380 580,350 C400,200 200,300 100,600 Z" fill="url(#bowGradient)" filter="url(#textureFilter)"></path>
                            <path d="M100,600 L780,300" opacity="0.6" stroke="#804a33" strokeDasharray="10 5" strokeWidth="2"></path>
                            <path d="M760,310 L790,290 L770,280 Z" fill="#211611"></path>
                        </svg>
                    </div>
                </div>

                {/* Right Side: Narrative Text (Asymmetrical Balance) */}
                <div className="lg:col-span-5 flex flex-col justify-center lg:justify-start lg:pt-32 items-center lg:items-end text-center lg:text-right relative z-30 order-1 lg:order-2 mb-12 lg:mb-0">
                    <div ref={textGroupRef} className="space-y-8">
                        {/* Chapter Marker */}
                        <div className="flex items-center justify-center lg:justify-end gap-3 text-saffron/80 lg:text-cream/60">
                            <span className="h-[1px] w-8 bg-current block"></span>
                            <span className="font-ui text-xs tracking-[0.3em] uppercase">Scene II</span>
                            <span className="h-[1px] w-8 bg-current block"></span>
                        </div>
                        {/* Main Heading */}
                        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-cream via-[#fcebd0] to-[#d4a056] drop-shadow-lg">
                            The<br /><span className="italic text-cream">Breaking</span>
                        </h1>
                        {/* Philosophical Subtext */}
                        <div className="max-w-md ml-auto space-y-6">
                            <p className="font-body text-xl md:text-2xl lg:text-3xl leading-relaxed text-cream/90 font-light text-glow">
                                "Strength is not force.<br />It is alignment."
                            </p>
                            <p className="font-body text-lg text-cream/60 leading-relaxed italic">
                                In the silence before the snap, destiny does not shout—it whispers to those who are listening.
                            </p>
                        </div>
                        {/* Interactive Element (Scroll Indicator) */}
                        <div className="pt-12 flex justify-center lg:justify-end">
                            <div className="flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity duration-500 cursor-pointer group">
                                <span className="font-ui text-[10px] tracking-[0.2em] uppercase text-cream">Explore</span>
                                <div className="w-[1px] h-12 bg-gradient-to-b from-cream to-transparent relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-[bounce_2s_infinite]"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Gradient Fade (Transition to next scene) */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#211611] to-transparent z-10 pointer-events-none"></div>

            {/* Contextual "Story Points" Navigation (Floating on Right) */}
            <div className="absolute right-6 md:right-12 top-1/2 transform -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4">
                <a href="#swayamvar" className="w-1.5 h-1.5 rounded-full bg-cream/20 hover:bg-saffron transition-colors cursor-pointer" title="The Opening"></a>
                <a href="#thebow" className="w-2 h-2 rounded-full bg-saffron ring-4 ring-saffron/20 cursor-pointer" title="The Breaking"></a>
                <a href="#vidai" className="w-1.5 h-1.5 rounded-full bg-cream/20 hover:bg-saffron transition-colors cursor-pointer" title="The Parting"></a>
                <a href="#vanvaas" className="w-1.5 h-1.5 rounded-full bg-cream/20 hover:bg-saffron transition-colors cursor-pointer" title="The Journey"></a>
                <a href="#philosophy" className="w-1.5 h-1.5 rounded-full bg-cream/20 hover:bg-saffron transition-colors cursor-pointer" title="The Loom"></a>
            </div>
        </section>
    );
};

export default TheBow;
