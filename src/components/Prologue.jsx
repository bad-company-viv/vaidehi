import React from 'react';
import './Prologue.css';
import { ArrowDown } from 'lucide-react';

const Prologue = () => {
    return (
        <section className="section scroll-section prologue">
            <div className="dark-mode-overlay prologue-gradient"></div>

            {/* Subtle Background SVG Geometry */}
            <div className="geometry-circle"></div>

            <div className="container prologue-content relative z-10 text-center">
                <span className="subtitle fade-up">A Ramayana Archive</span>
                <h1 className="title-xl fade-up stagger-1">Threads of Tapasya</h1>

                <p className="fade-up stagger-2 mx-auto mt-6 text-xl max-w-2xl text-white/80 font-serif">
                    An immersive editorial exploring the sacred journey of Sita Ji
                    through the lens of luxury couture and timeless sacrifice.
                </p>

                <div className="mt-12 fade-up stagger-3">
                    <a href="#swayamvar" className="btn-primary light">
                        Begin the Journey
                        <ArrowDown size={18} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Prologue;
