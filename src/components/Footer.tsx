"use client";

import { Mail, Phone, Instagram, Linkedin, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer id="contact" className="py-24 bg-charcoal text-white relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12">
                    <div className="max-w-md">
                        <h2 className="text-6xl font-black italic mb-8">LET'S <span className="text-primary italic">TALK.</span></h2>
                        <p className="text-xl text-gray-400 font-light mb-12">
                            Currently open for freelance projects and full-time opportunities.
                            Let’s create something amazing together.
                        </p>

                        <div className="space-y-4">
                            <a href="mailto:sreefreelll@gmail.com" className="flex items-center gap-4 text-2xl hover:text-primary transition-colors group">
                                <Mail className="text-primary" /> sreefreelll@gmail.com
                                <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
                            </a>
                            <a href="tel:+917397580578" className="flex items-center gap-4 text-2xl hover:text-primary transition-colors group">
                                <Phone className="text-primary" /> +91 7397580578
                                <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
                            </a>
                        </div>
                    </div>

                    <div className="flex flex-col gap-6">
                        <h3 className="text-2xl font-bold italic border-b-2 border-primary pb-2">SOCIALS</h3>
                        <div className="flex flex-col gap-4 text-xl italic font-light">
                            <Link href="#" className="hover:text-primary transition-colors">Instagram</Link>
                            <Link href="#" className="hover:text-primary transition-colors">LinkedIn</Link>
                            <Link href="#" className="hover:text-primary transition-colors">Dribbble</Link>
                            <Link href="#" className="hover:text-primary transition-colors">Behance</Link>
                        </div>
                    </div>
                </div>

                <div className="mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="font-handwritten text-gray-500">
                        Designed & Built with ❤️ by SRIRAMM
                    </p>
                    <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
                        © 2026 SRIRAMM. Chennai, India
                    </p>
                </div>
            </div>

            {/* Decorative Ripped Paper Top */}
            <div className="absolute top-0 left-0 w-full h-16 bg-paper ripped-paper-top transform rotate-180" />
        </footer>
    );
}
