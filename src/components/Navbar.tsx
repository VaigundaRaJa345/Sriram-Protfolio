"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
    const navItems = [
        { name: "Works", href: "#works" },
        { name: "About", href: "#about" },
        { name: "Education", href: "#education" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 pointer-events-none">
            <div className="container mx-auto flex justify-end">
                <ul className="flex gap-8 pointer-events-auto">
                    {navItems.map((item, i) => (
                        <motion.li
                            key={item.name}
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.8 + i * 0.1 }}
                        >
                            <Link
                                href={item.href}
                                className="font-handwritten text-xl text-white hover:text-primary transition-colors italic relative group"
                            >
                                {item.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
                            </Link>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
