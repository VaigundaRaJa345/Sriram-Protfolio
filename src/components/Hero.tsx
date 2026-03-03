"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
            {/* Ripped Paper Header */}
            <div className="absolute top-0 left-0 w-full h-32 bg-paper ripped-paper-bottom z-10 flex items-center justify-center">
                <h2 className="text-charcoal font-handwritten text-3xl font-bold tracking-widest uppercase">
                    Digital Scrapbook v1.0
                </h2>
            </div>

            <div className="container mx-auto px-6 flex flex-col items-center">
                <motion.div
                    initial={{ y: -500, rotate: -10, opacity: 0 }}
                    animate={{ y: 0, rotate: -2, opacity: 1 }}
                    transition={{
                        type: "spring",
                        damping: 12,
                        stiffness: 100,
                        delay: 0.5
                    }}
                    className="relative bg-white p-4 pb-12 shadow-2xl transform hover:rotate-2 transition-transform duration-300"
                >
                    {/* Tapes */}
                    <div className="tape tape-top-left bg-blue-400/30" />
                    <div className="tape tape-top-right bg-yellow-400/30" />

                    <div className="relative w-64 h-80 overflow-hidden bg-gray-100">
                        <Image
                            src="/sriram.png"
                            alt="Sriram"
                            fill
                            className="object-cover"
                            priority
                        />
                        {/* Digital Sticker */}
                        <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-primary ripped-paper-top rounded-full flex items-center justify-center rotate-12 shadow-lg">
                            <span className="font-handwritten text-white text-xs text-center leading-none">
                                HI!<br />I'M SRIRAM
                            </span>
                        </div>
                    </div>

                    <div className="mt-6 text-center">
                        <p className="font-handwritten text-charcoal text-xl">Sriramm</p>
                    </div>
                </motion.div>

                <div className="mt-12 text-center max-w-2xl">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="text-6xl md:text-8xl font-black italic tracking-tighter"
                    >
                        SRIRAMM<span className="text-primary">.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="mt-4 text-xl md:text-2xl text-gray-400 font-light italic"
                    >
                        "Motivated UI/UX Designer specializing in user-centered design and prototyping."
                    </motion.p>
                </div>

                {/* Hand-drawn Stars (CSS/Sticker) */}
                <div className="absolute top-1/2 left-10 opacity-20 hidden md:block">
                    <svg width="100" height="100" viewBox="0 0 100 100" className="fill-primary">
                        <path d="M50 0L61.8 35.4H98.2L68.2 56.6L80 92L50 70.8L20 92L31.8 56.6L1.8 35.4H38.2L50 0Z" />
                    </svg>
                </div>
                <div className="absolute bottom-1/4 right-10 opacity-20 hidden md:block">
                    <svg width="80" height="80" viewBox="0 0 100 100" className="fill-yellow-400 rotate-45">
                        <path d="M50 0L61.8 35.4H98.2L68.2 56.6L80 92L50 70.8L20 92L31.8 56.6L1.8 35.4H38.2L50 0Z" />
                    </svg>
                </div>
            </div>
        </section>
    );
}
