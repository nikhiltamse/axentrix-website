'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/#about', label: 'About Us' },
    { href: '/#services', label: 'Services' },
    { href: '/#portfolio', label: 'Portfolio' },
    { href: '/blog', label: 'Blog' },
    { href: '/careers', label: 'Careers' },
    { href: '/#contact', label: 'Contact' },
];

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const headerStyle = {
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'white',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        boxShadow: isScrolled ? '0 10px 15px -3px rgba(0, 0, 0, 0.05)' : 'none',
        height: isScrolled ? '80px' : '100px',
        transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
        borderBottom: isScrolled ? '1px solid #F1F5F9' : 'none',
    };

    return (
        <header style={headerStyle} className="fixed top-0 left-0 right-0 z-50 flex items-center">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center group">
                        <Image
                            src="/assets/axentrix-logo_123.png"
                            alt="AXENTRIX Logo"
                            width={200}
                            height={70}
                            className="h-10 md:h-12 w-auto transition-transform duration-500 group-hover:scale-105"
                            priority
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-[10px] font-black uppercase tracking-[0.2em] text-[#64748B] hover:text-[var(--primary)] transition-all relative group"
                            >
                                {link.label}
                                <span className="absolute bottom-[-10px] left-0 w-0 h-1 bg-[var(--primary)] transition-all group-hover:w-full" />
                            </Link>
                        ))}
                    </nav>

                    {/* CTA Button (Desktop) */}
                    <div className="hidden lg:block">
                        <Button size="sm" className="px-8 font-black uppercase tracking-widest text-[10px]" asChild>
                            <Link href="mailto:info@axentrix.co.in">Get Started</Link>
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 text-[#0F172A] hover:text-[var(--primary)] transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMobileMenuOpen && (
                    <motion.nav
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="lg:hidden absolute top-[100%] left-0 w-full bg-white border-b-4 border-[var(--primary)] shadow-2xl py-8 px-6"
                    >
                        <div className="flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-xs font-black uppercase tracking-widest text-[#0F172A] hover:text-[var(--primary)] py-2 border-b border-slate-50"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <Button size="md" className="w-full mt-4 font-black uppercase tracking-widest text-xs" asChild>
                                <Link href="mailto:info@axentrix.co.in">Access Portal</Link>
                            </Button>
                        </div>
                    </motion.nav>
                )}
            </div>
        </header>
    );
}
