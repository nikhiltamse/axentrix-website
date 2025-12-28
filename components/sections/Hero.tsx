'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { ArrowRight, Box, Shield, Briefcase } from 'lucide-react';

export function Hero() {
    const floatCardStyle = {
        backgroundColor: '#ffffff',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
        padding: '1.5rem',
        border: '1px solid #F1F5F9',
        borderRadius: '0px',
    };

    return (
        <section id="home" className="relative min-h-[90vh] flex items-center bg-white overflow-hidden">
            {/* High-quality grid background */}
            <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

            <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-center lg:text-left"
                    >
                        <p className="text-[var(--primary)] font-bold tracking-[0.3em] uppercase text-sm mb-8">
                            Premium Engineering Consultancy
                        </p>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#0F172A] mb-8 leading-[1.1]">
                            The Future of <br />
                            <span className="text-[var(--primary)]">Engineering</span> is Here.
                        </h1>

                        <p className="text-xl text-slate-500 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
                            AXENTRIX delivers cutting-edge CAD design, product development, and automation solutions for high-performance manufacturers and SMEs.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                            <Button size="lg" className="px-10 py-5 text-lg" asChild>
                                <Link href="mailto:info@axentrix.co.in" className="flex items-center gap-3">
                                    Talk to an Engineer
                                    <ArrowRight size={20} />
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" className="px-10 py-5 text-lg" asChild>
                                <Link href="/#contact">
                                    Schedule Consultation
                                </Link>
                            </Button>
                        </div>

                        {/* High-Impact Stats */}
                        <div className="grid grid-cols-3 gap-8 mt-20 pt-16 border-t border-slate-100">
                            <div>
                                <div className="text-4xl font-black text-[#0F172A]">50+</div>
                                <div className="text-xs uppercase tracking-widest font-black text-slate-400 mt-2">Projects</div>
                            </div>
                            <div>
                                <div className="text-4xl font-black text-[#0F172A]">30+</div>
                                <div className="text-xs uppercase tracking-widest font-black text-slate-400 mt-2">Global Clients</div>
                            </div>
                            <div>
                                <div className="text-4xl font-black text-[#0F172A]">24/7</div>
                                <div className="text-xs uppercase tracking-widest font-black text-slate-400 mt-2">Expert Support</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Image with Floating Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative shadow-[40px_40px_0px_0px_rgba(230,57,70,0.05)] border-l-8 border-b-8 border-[var(--primary)]">
                            <Image
                                src="/assets/cover-image.png"
                                alt="AXENTRIX Engineering Solutions"
                                width={800}
                                height={600}
                                className="w-full h-auto grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                                priority
                            />
                        </div>

                        {/* Redesigned Floating Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                            className="absolute -bottom-8 -left-8 md:-left-12 max-w-[280px] hidden sm:block"
                        >
                            <div style={floatCardStyle} className="group flex items-start gap-4">
                                <div className="w-12 h-12 bg-rose-50 text-[var(--primary)] flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-[var(--primary)] group-hover:text-white">
                                    <Shield size={24} />
                                </div>
                                <div className="pt-1">
                                    <div className="font-black text-[#0F172A] uppercase tracking-tighter mb-1">Quality Certified</div>
                                    <div className="text-xs text-slate-400 leading-tight">Delivering ISO-standard engineering precision.</div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
