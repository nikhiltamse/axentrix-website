'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Phone, Mail, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';

export function Contact() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        service: '',
        message: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    // Guaranteed styles to bypass potential Tailwind generation issues
    const inputStyle = {
        padding: '1.25rem 1.5rem',
        fontSize: '1rem',
        width: '100%',
        backgroundColor: '#fff',
        border: '2px solid #E2E8F0',
        borderRadius: '0px', // Square corners as per user preference
        transition: 'all 0.2s ease-in-out',
        outline: 'none',
    };

    const cardStyle = {
        padding: '3rem',
        backgroundColor: '#ffffff',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column' as const,
        justifyContent: 'center',
        border: '1px solid #F1F5F9',
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
                    name: `${formData.firstName} ${formData.lastName}`,
                    email: formData.email,
                    service: formData.service,
                    message: formData.message,
                }),
            });

            if (response.ok) {
                setSubmitStatus('success');
                setFormData({ firstName: '', lastName: '', email: '', service: '', message: '' });
            } else {
                setSubmitStatus('error');
            }
        } catch (error) {
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-32 bg-[#F8FAFC]">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Section Header */}
                <div className="text-center mb-24">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[var(--primary)] font-bold tracking-[0.2em] uppercase text-sm mb-6"
                    >
                        Connect With Us
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-6xl font-bold text-[#0F172A] mb-8 leading-tight"
                    >
                        Start Your Next Engineering <br className="hidden md:block" /> Revolution Today
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="w-24 h-1.5 bg-[var(--primary)] mx-auto mb-8"
                    />
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed"
                    >
                        Our team of experts is ready to transform your vision into reality.
                        Let's build the future together.
                    </motion.p>
                </div>

                {/* Contact Grid */}
                <div className="grid lg:grid-cols-5 gap-12 lg:gap-0 items-stretch">
                    {/* Contact Info - Left Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="lg:col-span-2 relative z-10"
                    >
                        <div style={cardStyle} className="rounded-none border-r-0 lg:border-r-2 border-slate-100">
                            <h3 className="text-3xl font-bold text-[#0F172A] mb-12">Contact Information</h3>

                            <div className="space-y-12">
                                {/* Phone */}
                                <div className="group flex items-center gap-8">
                                    <div className="w-16 h-16 bg-slate-50 text-[var(--primary)] flex items-center justify-center transition-colors group-hover:bg-[var(--primary)] group-hover:text-white">
                                        <Phone size={32} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Call Us</p>
                                        <p className="text-xl font-bold text-[#1E293B] group-hover:text-[var(--primary)] transition-colors">+91 70219 10030</p>
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="group flex items-center gap-8">
                                    <div className="w-16 h-16 bg-slate-50 text-[var(--primary)] flex items-center justify-center transition-colors group-hover:bg-[var(--primary)] group-hover:text-white">
                                        <Mail size={32} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Email Us</p>
                                        <div className="space-y-1">
                                            <p className="text-xl font-bold text-[#1E293B] group-hover:text-[var(--primary)] transition-colors">ceo@axentrix.co.in</p>
                                            <p className="text-slate-500 font-medium">info@axentrix.co.in</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Location */}
                                <div className="group flex items-center gap-8">
                                    <div className="w-16 h-16 bg-slate-50 text-[var(--primary)] flex items-center justify-center transition-colors group-hover:bg-[var(--primary)] group-hover:text-white">
                                        <MapPin size={32} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Global Presence</p>
                                        <p className="text-xl font-bold text-[#1E293B]">Mumbai, India</p>
                                        <p className="text-slate-500 font-medium whitespace-nowrap">www.axentrix.co.in</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-16 pt-12 border-t border-slate-100 italic text-slate-400 text-sm">
                                Available for queries 24/7. Response time: &lt; 2h
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form - Right Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        className="lg:col-span-3 lg:-ml-4 relative z-0"
                    >
                        <div style={{ ...cardStyle, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)' }} className="bg-white border-2 border-slate-50">
                            <div className="mb-12">
                                <h3 className="text-3xl font-bold text-[#0F172A] mb-4">Send us a Message</h3>
                                <p className="text-slate-500">Need specific details? Fill out the brief form below and our project managers will contact you immediately.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">First Name</label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            placeholder="Enter first name"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            required
                                            style={inputStyle}
                                            onFocus={(e) => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 4px rgba(230, 57, 70, 0.1)'; }}
                                            onBlur={(e) => { e.target.style.borderColor = '#E2E8F0'; e.target.style.boxShadow = 'none'; }}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Last Name</label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            placeholder="Enter last name"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            required
                                            style={inputStyle}
                                            onFocus={(e) => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 4px rgba(230, 57, 70, 0.1)'; }}
                                            onBlur={(e) => { e.target.style.borderColor = '#E2E8F0'; e.target.style.boxShadow = 'none'; }}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="email@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        style={inputStyle}
                                        onFocus={(e) => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 4px rgba(230, 57, 70, 0.1)'; }}
                                        onBlur={(e) => { e.target.style.borderColor = '#E2E8F0'; e.target.style.boxShadow = 'none'; }}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Project Type</label>
                                    <select
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        required
                                        style={inputStyle}
                                        onFocus={(e) => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 4px rgba(230, 57, 70, 0.1)'; }}
                                        onBlur={(e) => { e.target.style.borderColor = '#E2E8F0'; e.target.style.boxShadow = 'none'; }}
                                    >
                                        <option value="">Select a service</option>
                                        <option>CAD Design & Drafting</option>
                                        <option>Product Development</option>
                                        <option>Automation Solutions</option>
                                        <option>IT Solutions</option>
                                        <option>Photorealistic Rendering</option>
                                        <option>Parking System Automation</option>
                                        <option>AI ML Integration</option>
                                        <option>Website Development</option>
                                        <option>Cloud Consulting</option>
                                        <option>Other</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Brief Message</label>
                                    <textarea
                                        name="message"
                                        placeholder="Describe your requirements briefly..."
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={4}
                                        style={{ ...inputStyle, resize: 'none' }}
                                        onFocus={(e) => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 4px rgba(230, 57, 70, 0.1)'; }}
                                        onBlur={(e) => { e.target.style.borderColor = '#E2E8F0'; e.target.style.boxShadow = 'none'; }}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    style={{
                                        width: '100%',
                                        backgroundColor: 'var(--primary)',
                                        color: 'white',
                                        padding: '1.25rem',
                                        fontWeight: '800',
                                        fontSize: '1.125rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.15em',
                                        border: 'none',
                                        cursor: isSubmitting ? 'not-allowed' : 'pointer',
                                        transition: 'all 0.3s ease',
                                        boxShadow: '0 10px 15px -3px rgba(230, 57, 70, 0.3)',
                                    }}
                                    className="hover:bg-[var(--primary-dark)] hover:translate-y-[-2px] hover:shadow-2xl active:translate-y-[1px]"
                                >
                                    {isSubmitting ? 'Transmitting...' : 'Send Inquiry'}
                                </button>

                                {submitStatus === 'success' && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex items-center gap-3 p-5 bg-emerald-50 border-2 border-emerald-100 text-emerald-700 font-bold"
                                    >
                                        <CheckCircle2 size={24} />
                                        <span>Inquiry sent successfully. We will call you within 2 hours.</span>
                                    </motion.div>
                                )}

                                {submitStatus === 'error' && (
                                    <div className="flex items-center gap-3 p-5 bg-rose-50 border-2 border-rose-100 text-rose-700 font-bold">
                                        <AlertCircle size={24} />
                                        <span>Connection failed. Please try again or call us directly.</span>
                                    </div>
                                )}
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Visual Decorative Grid */}
            <div className="absolute top-0 right-0 w-1/3 h-full overflow-hidden pointer-events-none opacity-[0.03] select-none">
                <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
            </div>
        </section>
    );
}
