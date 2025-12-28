'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const partners = [
    { name: 'Partner 1', logo: '/assets/Partner 1.png' },
    { name: 'Partner 2', logo: '/assets/Partner 2.png' },
    { name: 'Partner 3', logo: '/assets/Partner 3.png' },
    { name: 'Harp Storage System', logo: '/assets/HarpStorageSystemLogo.png' },
    { name: 'VoltJet Electricals', logo: '/assets/VoltJetLogo.png' },
];

export function ClientCarousel() {
    // Duplicate partners for seamless loop
    const duplicatedPartners = [...partners, ...partners, ...partners];

    return (
        <section className="py-24 bg-white border-b border-slate-50 overflow-hidden relative">
            <div className="container mx-auto px-4 mb-16 relative z-10">
                <div className="text-center">
                    <p className="text-[var(--primary)] font-bold tracking-[0.3em] uppercase text-xs mb-4">
                        Strategic Collaborations
                    </p>
                    <h2 className="text-4xl font-bold text-[#0F172A] mb-4">
                        Trusted by Engineering Leaders
                    </h2>
                    <div className="w-16 h-1 bg-[var(--primary)] mx-auto mt-6" />
                </div>
            </div>

            {/* Infinite scrolling logic */}
            <div className="relative group">
                <div className="flex overflow-hidden">
                    <motion.div
                        className="flex gap-20 items-center py-4"
                        animate={{
                            x: [0, -336 * partners.length], // (256px width + 80px gap) per partner
                        }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: "loop",
                                duration: 30,
                                ease: "linear",
                            },
                        }}
                    >
                        {duplicatedPartners.map((partner, index) => (
                            <div
                                key={`${partner.name}-${index}`}
                                className="flex-shrink-0 w-64 h-24 flex items-center justify-center p-6 bg-slate-50 border border-slate-100 transition-all duration-300 hover:shadow-lg hover:border-[var(--primary)] group"
                            >
                                <Image
                                    src={partner.logo}
                                    alt={partner.name}
                                    width={200}
                                    height={100}
                                    className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Industrial gradient masks */}
                <div className="absolute left-0 top-0 bottom-0 w-48 bg-gradient-to-r from-white via-white/80 to-transparent pointer-events-none z-10" />
                <div className="absolute right-0 top-0 bottom-0 w-48 bg-gradient-to-l from-white via-white/80 to-transparent pointer-events-none z-10" />
            </div>

            {/* Background design signal */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-slate-100" />
        </section>
    );
}
