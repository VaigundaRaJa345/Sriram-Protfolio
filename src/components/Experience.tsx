"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, MapPin } from "lucide-react";

export default function Experience() {
    return (
        <section id="education" className="py-24 bg-paper text-charcoal">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Education */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="p-8 border-4 border-charcoal bg-white relative shadow-[8px_8px_0px_0px_rgba(18,18,18,1)]"
                    >
                        <div className="absolute -top-6 -left-6 bg-primary p-4 rotate-[-12deg] shadow-lg">
                            <GraduationCap className="text-white" size={32} />
                        </div>
                        <h2 className="text-3xl font-black mb-8 italic">EDUCATION</h2>
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-xl font-bold uppercase">BSC Computer Science</h3>
                                <p className="font-handwritten text-lg">Thiruthangal Nadar College</p>
                                <p className="text-sm opacity-60">2022 - 2025</p>
                            </div>
                            <div className="pt-6 border-t border-charcoal/10">
                                <h3 className="text-xl font-bold uppercase">UI/UX Design Certification</h3>
                                <p className="font-handwritten text-lg">Novi Tech Pvt Ltd</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Achievement */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center justify-center p-8 border-4 border-dashed border-charcoal/40 bg-transparent rounded-3xl"
                    >
                        <div className="relative w-48 h-48 mb-6">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 border-4 border-dashed border-primary rounded-full"
                            />
                            <div className="absolute inset-4 bg-charcoal rounded-full flex flex-col items-center justify-center text-center p-4 shadow-xl">
                                <Award className="text-primary mb-2" size={40} />
                                <span className="text-white font-black text-xs leading-tight">100 DAYS OF UI CHALLENGE</span>
                            </div>
                        </div>
                        <p className="text-center font-handwritten text-xl max-w-xs">
                            "Mastered the craft through consistency and daily creative exploration."
                        </p>
                        <div className="mt-8 flex items-center gap-2 font-bold text-sm bg-charcoal text-white px-4 py-2 rounded-full">
                            <MapPin size={16} /> Chennai, India
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
