'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Clock, Mail, ShieldCheck, Zap, Globe, ArrowRight } from 'lucide-react';

const jobOpenings = [
    {
        title: 'Senior CAD Design Engineer',
        department: 'Engineering',
        location: 'Mumbai, India',
        type: 'Full-time',
        description: 'Lead our complex design cycles from conception to final execution.',
        requirements: [
            '5+ years experience in heavy industrial CAD',
            'Expert proficiency in SolidWorks & AutoCAD',
            'Advanced structural analysis capabilities',
        ],
    },
    {
        title: 'Automation & Robotics Engineer',
        department: 'Automation',
        location: 'Mumbai, India',
        type: 'Full-time',
        description: 'Architecting the brain of Next-Gen Special Purpose Machines.',
        requirements: [
            '3+ years in PLC/SCADA programming',
            'Mechatronics or Electrical engineering degree',
            'Hands-on robotics integration experience',
        ],
    },
    {
        title: 'Full Stack Systems Architect',
        department: 'IT Solutions',
        location: 'Remote / Hybrid',
        type: 'Full-time',
        description: 'Building the digital backbone for industrial transformation.',
        requirements: [
            'Expertise in React, Node.js & Spring Boot',
            'Experience with Cloud Infrastructure (AWS/Azure)',
            'Legacy system migration knowledge',
        ],
    },
];

const cultureValues = [
    { title: 'Absolute Precision', desc: 'Our engineering defaults to zero-error tolerances.', icon: ShieldCheck },
    { title: 'Rapid Innovation', desc: 'We move from concept to prototype in record cycles.', icon: Zap },
    { title: 'Global Outlook', desc: 'Solving local challenges with international standards.', icon: Globe },
];

export default function CareersPage() {
    const cardStyle = {
        padding: '3rem',
        backgroundColor: '#ffffff',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        border: '1px solid #F1F5F9',
        borderRadius: '0px',
        transition: 'all 0.4s ease',
    };

    const jobCardStyle = {
        padding: '3.5rem',
        backgroundColor: '#ffffff',
        borderLeft: '8px solid #F1F5F9',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        borderRadius: '0px',
        transition: 'all 0.4s ease',
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-32">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Header */}
                <div className="text-center mb-24">
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-[var(--primary)] font-bold tracking-[0.3em] uppercase text-xs mb-6"
                    >
                        Talent Acquisition
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-black text-[#0F172A] mb-8 leading-tight"
                    >
                        Engineer the <span className="text-[var(--primary)]">Future</span>
                    </motion.h1>
                    <div className="w-24 h-1.5 bg-[var(--primary)] mx-auto mb-10" />
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed"
                    >
                        Join an elite team of problem solvers dedicated to redefining industrial standards through precision and innovation.
                    </motion.p>
                </div>

                {/* Culture Cards */}
                <div className="grid md:grid-cols-3 gap-8 mb-32">
                    {cultureValues.map((val, idx) => (
                        <motion.div
                            key={val.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <div style={cardStyle} className="h-full group hover:-translate-y-2 hover:border-[var(--primary)]">
                                <div className="w-16 h-16 bg-rose-50 text-[var(--primary)] flex items-center justify-center mb-8 group-hover:bg-[var(--primary)] group-hover:text-white transition-colors">
                                    <val.icon size={32} />
                                </div>
                                <h3 className="text-2xl font-black text-[#0F172A] mb-4 uppercase tracking-tighter">{val.title}</h3>
                                <p className="text-slate-500 leading-relaxed font-medium">{val.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Job Openings */}
                <div className="mb-32">
                    <div className="flex items-end justify-between mb-16 px-4">
                        <div>
                            <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mb-2">Opportunities</p>
                            <h2 className="text-4xl font-black text-[#0F172A] uppercase">Active Deployments</h2>
                        </div>
                        <div className="hidden md:block w-32 h-px bg-slate-200" />
                    </div>

                    <div className="space-y-12">
                        {jobOpenings.map((job, index) => (
                            <motion.div
                                key={job.title}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <div
                                    style={jobCardStyle}
                                    className="group hover:border-[var(--primary)] hover:shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-12"
                                >
                                    <div className="max-w-xl">
                                        <div className="flex flex-wrap gap-6 mb-6">
                                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                                <Briefcase size={14} className="text-[var(--primary)]" />
                                                <span>{job.department}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                                <MapPin size={14} className="text-[var(--primary)]" />
                                                <span>{job.location}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                                <Clock size={14} className="text-[var(--primary)]" />
                                                <span>{job.type}</span>
                                            </div>
                                        </div>

                                        <h3 className="text-3xl font-black text-[#0F172A] mb-4 group-hover:text-[var(--primary)] transition-colors uppercase leading-none">
                                            {job.title}
                                        </h3>
                                        <p className="text-slate-500 text-lg mb-8 italic">
                                            "{job.description}"
                                        </p>

                                        <div className="grid sm:grid-cols-1 gap-3">
                                            {job.requirements.map(req => (
                                                <div key={req} className="flex items-center gap-4">
                                                    <div className="w-1.5 h-1.5 bg-slate-200 group-hover:bg-[var(--primary)] transition-colors" />
                                                    <span className="text-sm font-bold text-slate-600">{req}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex-shrink-0">
                                        <a
                                            href={`mailto:careers@axentrix.co.in?subject=Application for ${job.title}`}
                                            className="inline-flex items-center gap-4 bg-[#0F172A] text-white px-12 py-6 font-black uppercase tracking-widest text-xs hover:bg-[var(--primary)] transition-all transform hover:-translate-y-1 hover:shadow-2xl"
                                        >
                                            Transmit CV <ArrowRight size={18} />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Final Call to Action */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    style={{ ...cardStyle, backgroundColor: '#0F172A', border: 'none' }}
                    className="text-center group"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-8 uppercase tracking-tighter">
                        Architect Your Own Role
                    </h2>
                    <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                        Don't see a match for your expertise? We are always scouting for high-impact talent. Initiate a direct communication with our leadership.
                    </p>
                    <a
                        href="mailto:careers@axentrix.co.in"
                        className="inline-flex items-center gap-4 bg-[var(--primary)] text-white px-16 py-8 font-black uppercase tracking-widest text-sm hover:bg-[var(--primary-dark)] transition-all hover:scale-105"
                    >
                        Direct Inquiry <Mail size={20} />
                    </a>
                </motion.div>
            </div>
        </div>
    );
}
