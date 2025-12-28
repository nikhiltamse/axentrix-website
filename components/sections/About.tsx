'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Target, ShieldCheck } from 'lucide-react';

const features = [
    'Mumbai-based with pan-India reach',
    'Expert team of qualified engineers',
    'Cutting-edge technology solutions',
    'End-to-end project management',
];

const values = [
    'Innovation and Excellence',
    'Client-Centric Approach',
    'Quality and Precision',
    'Sustainable Solutions',
];

export function About() {
    const cardStyle = {
        padding: '3.5rem',
        backgroundColor: '#ffffff',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
        height: '100%',
        border: '1px solid #F1F5F9',
        borderRadius: '0px',
    };

    return (
        <section id="about" className="py-32 bg-white">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <p className="text-[var(--primary)] font-bold tracking-[0.2em] uppercase text-sm mb-6">
                            About AXENTRIX
                        </p>
                        <h2 className="text-5xl md:text-6xl font-bold text-[#0F172A] mb-8 leading-tight">
                            Engineering Excellence, <br />
                            <span className="text-[var(--primary)]">Innovation Driven</span>
                        </h2>

                        <div className="w-20 h-1.5 bg-[var(--primary)] mb-10" />

                        <p className="text-xl text-slate-500 mb-10 leading-relaxed">
                            Based in Mumbai, AXENTRIX Engineering Services Private Limited is a leading engineering consultancy specializing in cutting-edge technology solutions. We bridge the gap between innovative ideas and practical implementation.
                        </p>

                        {/* Features List */}
                        <div className="grid sm:grid-cols-2 gap-6 mb-8">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={feature}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-start gap-4"
                                >
                                    <div className="mt-1 w-6 h-6 rounded-none bg-slate-50 flex items-center justify-center border border-slate-200">
                                        <CheckCircle2 className="text-[var(--primary)]" size={14} />
                                    </div>
                                    <span className="text-slate-600 font-medium">{feature}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    >
                        <div style={cardStyle}>
                            {/* Our Vision */}
                            <div className="mb-16">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="p-3 bg-rose-50 text-[var(--primary)]">
                                        <Target size={32} />
                                    </div>
                                    <h3 className="text-3xl font-bold text-[#0F172A]">Our Vision</h3>
                                </div>
                                <p className="text-slate-500 text-lg leading-relaxed">
                                    To be the leading engineering consultancy that transforms innovative ideas into practical solutions, driving technological advancement across industries.
                                </p>
                            </div>

                            <div className="w-full h-px bg-slate-100 mb-16" />

                            {/* Core Values */}
                            <div>
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="p-3 bg-rose-50 text-[var(--primary)]">
                                        <ShieldCheck size={32} />
                                    </div>
                                    <h3 className="text-3xl font-bold text-[#0F172A]">Core Values</h3>
                                </div>
                                <ul className="grid grid-cols-1 gap-4">
                                    {values.map((value, index) => (
                                        <li key={value} className="flex items-center gap-4">
                                            <div className="w-2 h-2 bg-[var(--primary)]" />
                                            <span className="text-lg font-semibold text-slate-700">{value}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
