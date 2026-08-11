"use client";
import Image from "next/image";
import { motion } from "framer-motion";


export default function OurStory() {
    return (
        <section className="py-10 sm:py-14 md:py-16 lg:py-20">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-center">

                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.7 }}
                        className="w-full">
                        <div className="relative w-full aspect-4/3 overflow-hidden rounded-2xl sm:rounded-3xl">
                            <Image
                                src="https://images.unsplash.com/photo-1484154218962-a197022b5858"
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
                                alt="StayNest property"
                                className="object-cover"
                            />
                        </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.7 }}
                        className="w-full"
                    >
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-5">
                            Our Story
                        </h2>

                        <p className="text-sm sm:text-base md:text-lg text-base-content/70 leading-7 sm:leading-8">
                            StayNest was founded with one simple goal:
                            making property rentals easy and trustworthy.
                            We connect tenants and property owners through
                            a secure and transparent platform where everyone
                            can find the perfect place to call home.
                        </p>

                        <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="p-4 rounded-xl bg-primary/10">
                                <h3 className="font-bold text-lg">
                                    Trusted
                                </h3>

                                <p className="text-sm text-base-content/60 mt-1">
                                    Safe and transparent rental experience.
                                </p>
                            </div>

                            <div className="p-4 rounded-xl bg-primary/10">
                                <h3 className="font-bold text-lg">
                                    Simple
                                </h3>

                                <p className="text-sm text-base-content/60 mt-1">
                                    Find and manage properties with ease.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}

