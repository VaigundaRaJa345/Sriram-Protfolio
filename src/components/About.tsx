"use client";

import { motion } from "framer-motion";

const softSkills = ["Problem Solving", "Creative Thinking", "Visual Communication", "Empathy", "User Research"];

export default function About() {
    return (
        <section id="about" className="py-24 bg-[#0a0a0a] text-white relative overflow-hidden border-y border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-5xl font-black mb-8 underline decoration-primary decoration-4 underline-offset-8">
                            ABOUT & SKILLS
                        </h2>
                        <p className="text-xl leading-relaxed mb-8 italic">
                            I blend technical BSC Computer Science knowledge with a deep passion for visual storytelling.
                            My focus is on creating seamless digital experiences that feel human and tactile.
                        </p>

                        <div className="space-y-8">
                            <div>
                                <h3 className="text-2xl font-bold mb-4 uppercase tracking-wider">Expertise</h3>
                                <div className="flex flex-wrap gap-4">
                                    {["Figma", "Adobe XD", "Canva", "Persona Creation", "User Journey Mapping"].map((skill) => (
                                        <span key={skill} className="px-4 py-2 border-2 border-charcoal font-bold hover:bg-charcoal hover:text-paper transition-colors cursor-default">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative h-[400px] flex items-center justify-center">
                        {/* Floating Tags Area */}
                        <div className="absolute inset-0 border-4 border-dashed border-charcoal/20 rounded-3xl" />
                        <div className="relative w-full h-full">
                            {softSkills.map((skill, i) => (
                                <motion.div
                                    key={skill}
                                    drag
                                    dragConstraints={{ left: -150, right: 150, top: -150, bottom: 150 }}
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    transition={{ type: "spring", delay: i * 0.1 }}
                                    className="absolute cursor-grab active:cursor-grabbing px-6 py-3 bg-white border-2 border-charcoal shadow-[4px_4px_0px_0px_rgba(18,18,18,1)] font-handwritten text-lg whitespace-nowrap"
                                    style={{
                                        left: `${20 + (i * 15)}%`,
                                        top: `${10 + (i * 20)}%`,
                                        rotate: i % 2 === 0 ? "5deg" : "-5deg"
                                    }}
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </div>
                        <p className="absolute bottom-4 right-4 font-handwritten opacity-50 text-sm">
                            (Click & Drag to shuffle)
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
