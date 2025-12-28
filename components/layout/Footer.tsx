import Link from 'next/link';
import Image from 'next/image';
import { Linkedin, Facebook, Instagram, Twitter, ExternalLink } from 'lucide-react';
import { Button } from '../ui/Button';

const footerLinks = {
    services: [
        'CAD Design & Drafting',
        'Product Development',
        'Automation Solutions',
        'IT Solutions',
        '3D Rendering',
        'AI ML Integration',
        'Web Development',
        'Cloud Consulting',
    ],
    company: [
        { label: 'Our Story', href: '/#about' },
        { label: 'Methodology', href: '/#services' },
        { label: 'Case Studies', href: '/#portfolio' },
        { label: 'Insights', href: '/blog' },
        { label: 'Join Team', href: '/careers' },
    ],
    legal: [
        'Privacy Policy',
        'Terms of Service',
        'Safety Protocol',
    ]
};

const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/company/axentrix-engineering-services/', label: 'LinkedIn' },
    { icon: Facebook, href: 'https://www.facebook.com/share/1F6aHirSkQ/?mibextid=wwXIfr', label: 'Facebook' },
    { icon: Instagram, href: 'https://www.instagram.com/axentrix_es/', label: 'Instagram' },
    { icon: Twitter, href: 'https://x.com/Axentrixx', label: 'Twitter' },
];

export function Footer() {
    return (
        <footer className="bg-[#0F172A] text-white overflow-hidden relative">
            {/* Background design signal */}
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.02] pointer-events-none select-none">
                <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            </div>

            <div className="container mx-auto px-4 py-24 md:py-32 relative z-10 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 md:gap-24">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="inline-block mb-10 transition-transform hover:scale-105">
                            <Image
                                src="/assets/axentrix-logo-new_222.png"
                                alt="AXENTRIX Logo"
                                width={220}
                                height={60}
                                className="h-10 w-auto brightness-0 invert"
                            />
                        </Link>
                        <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-sm">
                            Engineering excellence through innovation and absolute precision. Your trusted advisor for complex digital and industrial transformations.
                        </p>

                        <div className="flex gap-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-12 h-12 bg-slate-800 text-white flex items-center justify-center transition-all hover:bg-[var(--primary)] hover:-translate-y-1"
                                    aria-label={social.label}
                                >
                                    <social.icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Services Column */}
                    <div>
                        <h3 className="text-xs font-black uppercase tracking-[0.3em] text-[var(--primary)] mb-10">Solutions</h3>
                        <ul className="space-y-4">
                            {footerLinks.services.map((service) => (
                                <li key={service}>
                                    <span className="text-slate-400 text-sm font-medium hover:text-white transition-colors cursor-pointer flex items-center group">
                                        <div className="w-0 h-px bg-[var(--primary)] transition-all group-hover:w-3 mr-0 group-hover:mr-2" />
                                        {service}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h3 className="text-xs font-black uppercase tracking-[0.3em] text-[var(--primary)] mb-10">Corporate</h3>
                        <ul className="space-y-4">
                            {footerLinks.company.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-slate-400 text-sm font-medium hover:text-white transition-colors flex items-center group"
                                    >
                                        <div className="w-0 h-px bg-[var(--primary)] transition-all group-hover:w-3 mr-0 group-hover:mr-2" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact & Global Presence */}
                    <div className="bg-slate-800/50 p-10 border-l border-[var(--primary)]">
                        <h3 className="text-xs font-black uppercase tracking-[0.3em] text-white mb-8">Headquarters</h3>
                        <div className="space-y-6">
                            <div>
                                <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1">Office</p>
                                <p className="text-sm font-bold text-white">Mumbai, India</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1">Direct Line</p>
                                <p className="text-sm font-bold text-white">+91 70219 10030</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1">Support Email</p>
                                <p className="text-sm font-bold text-white group cursor-pointer hover:text-[var(--primary)] transition-colors">
                                    ceo@axentrix.co.in
                                </p>
                            </div>
                            <Button size="sm" variant="outline" className="w-full mt-4 text-[10px] font-black uppercase tracking-widest border-slate-700 text-white" asChild>
                                <a href="mailto:info@axentrix.co.in" className="flex items-center justify-center gap-2">
                                    Book Meeting <ExternalLink size={12} />
                                </a>
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-800 mt-24 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
                        © {new Date().getFullYear()} AXENTRIX ENGINEERING SERVICES PRIVATE LIMITED.
                    </p>
                    <div className="flex gap-8">
                        {footerLinks.legal.map(item => (
                            <span key={item} className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] hover:text-white cursor-pointer transition-colors">
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
