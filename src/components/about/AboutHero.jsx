"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, BadgeCheck} from "lucide-react";


export default function AboutHero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa')", backgroundSize: "cover", backgroundPosition: "center"}}>
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/60 to-black/70" />

            {/* Decorative Blur */}
            <div className="absolute top-24 left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-20 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: .8 }}
                    className="max-w-4xl mx-auto text-center text-white">

                    
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/20 border border-primary/30 backdrop-blur-md mb-6">
                        <BadgeCheck className="w-5 h-5 text-primary" />

                        <span className="font-semibold">
                            Bangladesh`s Trusted Rental Platform
                        </span>
                    </div>

                    {/* Heading */}
                    <h1 className="text-5xl md:text-7xl font-black leading-tight">
                        Find Your Perfect
                        <span className="block text-primary">
                            Rental Home
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mt-5 text-md md:text-xl text-gray-200 max-w-7xl mx-auto leading-relaxed">
                        StayNest connects tenants and property owners through
                        a secure, transparent, and modern rental platform.
                        Discover verified properties, book with confidence,
                        and enjoy a seamless renting experience.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row justify-center gap-5 mt-10">

                        <Link href="/allProperties" className="btn btn-primary rounded-full px-8">
                            Browse Properties
                            <ArrowRight size={18} />
                        </Link>

                        <Link href="/contact" className="btn btn-outline text-white border-white hover:bg-white hover:text-black rounded-full px-8">
                            Contact Us
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
