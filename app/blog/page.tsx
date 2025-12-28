'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, BookOpen, Share2 } from 'lucide-react';

export default function BlogPage() {
    const cardStyle = {
        padding: '5rem',
        backgroundColor: '#ffffff',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
        border: '1px solid #F1F5F9',
        borderRadius: '0px',
        textAlign: 'center' as const,
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-32 flex items-center">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Header */}
                <div className="text-center mb-24">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-[var(--primary)] font-bold tracking-[0.3em] uppercase text-xs mb-6"
                    >
                        Intellectual Property
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-6xl font-black text-[#0F172A] mb-8 leading-tight"
                    >
                        AXENTRIX <span className="text-[var(--primary)]">Insights</span>
                    </motion.h1>
                    <div className="w-24 h-1.5 bg-[var(--primary)] mx-auto mb-10" />
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed"
                    >
                        Deep dives into industrial automation, AI-driven engineering, and the future of digital transformation.
                    </motion.p>
                </div>

                {/* Coming Soon: Premium Architectural Block */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                    className="max-w-4xl mx-auto relative group"
                >
                    <div style={cardStyle} className="relative z-10">
                        <div className="w-20 h-20 bg-rose-50 text-[var(--primary)] flex items-center justify-center mx-auto mb-10 transition-transform group-hover:rotate-12">
                            <BookOpen size={40} />
                        </div>
                        <h2 className="text-4xl font-black text-[#0F172A] mb-6 uppercase tracking-tight">
                            Publication Pipeline Active
                        </h2>
                        <p className="text-slate-500 text-lg mb-12 leading-relaxed max-w-xl mx-auto">
                            Our engineering leads are currently documenting their latest breakthroughs in Smart Parking Systems and Cloud-Native Industrial Architectures.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <a
                                href="/#contact"
                                className="bg-[var(--primary)] text-white px-10 py-5 font-black uppercase tracking-widest text-xs hover:bg-[var(--primary-dark)] transition-all hover:translate-y-[-2px] hover:shadow-xl"
                            >
                                Get Early Access
                            </a>
                            <div className="flex items-center gap-4 text-slate-400 group-hover:text-slate-600 transition-colors">
                                <Share2 size={20} />
                                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Join the network</span>
                            </div>
                        </div>
                    </div>

                    {/* Background architectural signal */}
                    <div className="absolute -top-10 -left-10 w-40 h-40 border-l-4 border-t-4 border-slate-100 -z-0" />
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 border-r-4 border-b-4 border-slate-100 -z-0" />
                </motion.div>
            </div>
        </div>
    );
}
