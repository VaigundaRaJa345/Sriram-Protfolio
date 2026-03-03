"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

const projects = [
    {
        title: "Custom T-Shirt App",
        description: "Interactive prototype for a custom apparel ordering platform.",
        image: "/tshirt.png",
        link: "https://www.figma.com/proto/s9kQ3ljk859d57KphW1P63/t-shirt?node-id=3-40&t=8bwl7f4zsnOl7ppi-1",
        color: "bg-blue-50"
    },
    {
        title: "Tomato Food App",
        description: "Clean and modern mobile interface for food delivery.",
        image: "/tomato.png",
        link: "https://www.figma.com/proto/fpJ5SMRByshW49lQolgDHj/Tomato?node-id=0-1&t=dLHJIYsZlSYiWrRY-1",
        color: "bg-orange-50"
    },
    {
        title: "Car Sale UI",
        description: "Premium automotive sales dashboard and mobile app.",
        image: "/car.png",
        link: "https://www.figma.com/proto/kVEkEwEvxckTeYw8qcLhb3/car-sall?node-id=1-2&t=0du67WIDGE3n526x-1",
        color: "bg-[#1a1a1a]"
    }
];

export default function Gallery() {
    return (
        <section id="works" className="py-24 bg-charcoal">
            <div className="container mx-auto px-6">
                <h2 className="text-5xl font-black mb-16 italic text-center">
                    SELECTED <span className="text-primary italic">WORKS</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                            viewport={{ once: true }}
                            className="group relative"
                        >
                            <div className={`relative aspect-[4/5] ${project.color} p-4 pb-16 transform transition-transform group-hover:rotate-1 group-hover:scale-105 shadow-xl`}>
                                {/* Tapes */}
                                <div className="tape tape-top-left opacity-60" />
                                <div className="tape tape-top-right opacity-60" />

                                <div className="relative w-full h-full overflow-hidden shadow-inner border border-black/5">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <Link
                                            href={project.link}
                                            target="_blank"
                                            className="bg-white text-charcoal px-6 py-3 font-bold rounded-full flex items-center gap-2 hover:bg-primary hover:text-white transition-colors"
                                        >
                                            View Prototype <ExternalLink size={18} />
                                        </Link>
                                    </div>
                                </div>

                                <div className="absolute bottom-4 left-4 right-4">
                                    <h3 className="text-charcoal font-bold text-xl">{project.title}</h3>
                                    <p className="text-charcoal/60 text-sm font-handwritten line-clamp-1">{project.description}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
