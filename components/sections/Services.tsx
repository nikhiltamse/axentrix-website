'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const services = [
    {
        category: 'INDUSTRIAL IT',
        title: 'IT Solutions for Industrial Sectors',
        description: 'Comprehensive IT infrastructure and digital solutions tailored for high-performance industrial and engineering environments.',
        image: '/assets/it-solutions.jpg',
    },
    {
        category: 'CAD & DRAFTING',
        title: 'CAD Design & Engineering Drafting',
        description: 'Professional 2D/3D mechanical, civil, and product design services executed with absolute precision and expertise.',
        image: '/assets/cad-design.jpg',
    },
    {
        category: 'VISUALIZATION',
        title: 'Photorealistic 3D Rendering',
        description: 'Elite visualization services to transform your engineering models into stunning, market-ready photographic assets.',
        image: '/assets/photorealistic-rendering.jpg',
    },
    {
        category: 'R&D',
        title: 'New Product Development',
        description: 'Full-cycle innovation management from initial concept and feasibility studies to functional prototype development.',
        image: '/assets/new-product-development.jpg',
    },
    {
        category: 'AUTOMATION',
        title: 'Special Purpose Machine Automation',
        description: 'Developing high-precision automation systems for specialized machinery to maximize production efficiency.',
        image: '/assets/spm-automation.jpg',
    },
    {
        category: 'SMART SYSTEMS',
        title: 'Advanced Parking Automation',
        description: 'Intelligent rotary, stack, and puzzle parking systems designed for modern urban spatial optimization.',
        image: '/assets/parking-system-automation.jpg',
    },
    {
        category: 'INTELLIGENCE',
        title: 'AI & Machine Learning Integration',
        description: 'Injecting advanced intelligence into industrial processes with custom-built ML models and AI frameworks.',
        image: '/assets/ai-ml-integration.jpg',
    },
    {
        category: 'DIGITAL',
        title: 'Website & Digital Transformation',
        description: 'Enterprise-grade web applications and digital platforms built to modernize your engineering presence.',
        image: '/assets/web-development-digital.jpg',
    },
    {
        category: 'INFRASTRUCTURE',
        title: 'Cloud Consulting & Strategy',
        description: 'Expert cloud architecture, secure data migration, and hybrid setup for seamless technological agility.',
        image: '/assets/cloud-consulting.jpg',
    },
];

export function Services() {
    const cardStyle = {
        backgroundColor: '#ffffff',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.02)',
        height: '100%',
        border: '1px solid #F1F5F9',
        borderRadius: '0px',
        display: 'flex',
        flexDirection: 'column' as const,
        transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
    };

    return (
        <section id="services" className="py-32 bg-[#F8FAFC]">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Section Header */}
                <div className="text-center mb-24">
                    <p className="text-[var(--primary)] font-bold tracking-[0.2em] uppercase text-sm mb-6">
                        Engineered Expertise
                    </p>
                    <h2 className="text-5xl md:text-6xl font-bold text-[#0F172A] mb-8 leading-tight">
                        Precision Solutions for <br className="hidden md:block" /> Complex Challenges
                    </h2>
                    <div className="w-24 h-1.5 bg-[var(--primary)] mx-auto mb-10" />
                    <p className="text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed">
                        We deliver end-to-end engineering excellence, from initial CAD drafting to sophisticated industrial automation and AI integration.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                        >
                            <div
                                style={cardStyle}
                                className="group hover:-translate-y-3 hover:shadow-2xl hover:border-[var(--primary)]"
                            >
                                <div className="relative h-64 overflow-hidden border-b border-slate-50">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        width={600}
                                        height={400}
                                        className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                    />
                                    <div className="absolute top-6 left-6">
                                        <span className="bg-[#0F172A] text-white text-[10px] font-black tracking-[0.2em] px-3 py-1.5 uppercase">
                                            {service.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-10 flex flex-col flex-grow">
                                    <h3 className="text-2xl font-bold text-[#0F172A] mb-4 group-hover:text-[var(--primary)] transition-colors leading-snug">
                                        {service.title}
                                    </h3>
                                    <p className="text-slate-500 mb-8 leading-relaxed">
                                        {service.description}
                                    </p>
                                    <div className="mt-auto pt-6 border-t border-slate-50 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[var(--primary)] opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
                                        Explore Capability <span className="text-xl">→</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
