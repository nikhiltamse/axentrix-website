'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const categories = ['All', 'Product Design', 'Industrial Design', 'Mechanical Engineering', 'Electrical Engineering', 'Material Handling', 'Parking Automation'];

const portfolioItems = [
    {
        title: 'Coffee Press Machine',
        category: 'Product Design',
        description: 'Detailed design and rendering of a modern coffee press machine.',
        image: '/assets/coffee-press-machine.png',
    },
    {
        title: 'Forklift Battery',
        category: 'Industrial Design',
        description: 'Design and visualization of a high-capacity forklift battery.',
        image: '/assets/forklift-battery.jpg',
    },
    {
        title: 'Heavy Duty Axle Design',
        category: 'Mechanical Engineering',
        description: 'Precision engineering and 3D modeling of a heavy-duty machine axle.',
        image: '/assets/machine-design.png',
    },
    {
        title: 'Hydraulic Lifter',
        category: 'Mechanical Engineering',
        description: 'Design and rendering of a robust hydraulic lifter for industrial use.',
        image: '/assets/hydraulic-lifter.png',
    },
    {
        title: 'Control Panel Design',
        category: 'Electrical Engineering',
        description: 'Advanced control panel design with intricate wiring harness integration.',
        image: '/assets/wiring-harness-2.png',
    },
    {
        title: 'Wire Harness',
        category: 'Electrical Engineering',
        description: 'Comprehensive wiring and layout for industrial electrical enclosures.',
        image: '/assets/wiring-harness-3.png',
    },
    {
        title: 'Pallet Lifter Design',
        category: 'Material Handling',
        description: 'Ergonomic and efficient design for a manual pallet lifter.',
        image: '/assets/pallet-lifter.png',
    },
    {
        title: 'All-in-one Parking System',
        category: 'Parking Automation',
        description: 'An integrated solution for modern parking facilities.',
        image: '/assets/all-in-one-parking.png',
    },
];

export function Portfolio() {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredItems = activeCategory === 'All'
        ? portfolioItems
        : portfolioItems.filter(item => item.category === activeCategory);

    const cardStyle = {
        backgroundColor: '#ffffff',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.02)',
        height: '100%',
        border: '1px solid #F1F5F9',
        borderRadius: '0px',
        overflow: 'hidden',
        transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
    };

    const filterButtonStyle = (isActive: boolean) => ({
        padding: '0.75rem 1.75rem',
        fontSize: '0.75rem',
        fontWeight: '900',
        textTransform: 'uppercase' as const,
        letterSpacing: '0.15em',
        borderRadius: '0px',
        border: isActive ? '2px solid var(--primary)' : '2px solid #E2E8F0',
        backgroundColor: isActive ? 'var(--primary)' : 'transparent',
        color: isActive ? 'white' : '#64748B',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
    });

    return (
        <section id="portfolio" className="py-32 bg-white">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <p className="text-[var(--primary)] font-bold tracking-[0.2em] uppercase text-sm mb-6">
                        Excellence in Motion
                    </p>
                    <h2 className="text-5xl md:text-6xl font-bold text-[#0F172A] mb-8 leading-tight">
                        Portfolio of Solutions
                    </h2>
                    <div className="w-24 h-1.5 bg-[var(--primary)] mx-auto mb-10" />
                    <p className="text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed">
                        A curated showcase of our engineering breakthroughs and product innovations across diverse industrial sectors.
                    </p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-4 mb-20">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            style={filterButtonStyle(activeCategory === category)}
                            className="hover:border-[var(--primary)] hover:text-[var(--primary)]"
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Portfolio Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item, index) => (
                            <motion.div
                                key={item.title}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div
                                    style={cardStyle}
                                    className="group hover:-translate-y-3 hover:shadow-2xl hover:border-[var(--primary)]"
                                >
                                    <div className="relative h-72 overflow-hidden border-b border-slate-50">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            width={600}
                                            height={450}
                                            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                                            <p className="text-white text-xs font-black uppercase tracking-widest mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                                Project Detail
                                            </p>
                                        </div>
                                    </div>
                                    <div className="p-10">
                                        <div className="text-[10px] font-black tracking-[0.2em] text-[var(--primary)] uppercase mb-3">
                                            {item.category}
                                        </div>
                                        <h3 className="text-2xl font-bold text-[#0F172A] mb-4 leading-tight group-hover:text-[var(--primary)] transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-slate-500 leading-relaxed text-sm">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
