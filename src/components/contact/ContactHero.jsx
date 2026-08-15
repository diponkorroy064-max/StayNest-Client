"use client";
import { Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
    {
        value: "24/7",
        label: "Customer Support",
        className: "text-primary",
    },
    {
        value: "500+",
        label: "Properties Listed",
        className: "text-success",
    },
    {
        value: "1000+",
        label: "Happy Tenants",
        className: "text-warning",
    },
];


export default function ContactHero() {
    return (
        <section className="relative overflow-hidden bg-linear-to-br from-primary/10 via-base-100 to-secondary/10 border-b border-base-300">

            {/* Background Blur */}
            <motion.div
                className="absolute -top-24 -left-24 w-72 h-72 bg-primary/20 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            <motion.div
                className="absolute -bottom-24 -right-24 w-72 h-72 bg-secondary/20 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }} />

            <div className="relative max-w-7xl mx-auto px-6 py-12">
                <motion.div
                    className="max-w-5xl mx-auto text-center"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}>

                    {/* Badge */}
                    <motion.div
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-semibold mb-6"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}>
                        <Mail size={18} />
                        Contact StayNest
                    </motion.div>

                    {/* Heading */}
                    <motion.h1
                        className="text-5xl md:text-6xl font-black leading-tight"
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.15 }}>
                        We'd Love to
                        <span className="text-primary"> Hear From You</span>
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                        className="mt-6 text-lg text-gray-500 leading-8"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.25 }}>
                        Whether you're searching for your next home, need assistance
                        with a booking, or have questions about your account, our
                        dedicated support team is here to help every step of the way.
                    </motion.p>

                    {/* Buttons */}
                    <motion.div
                        className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.35 }}>
                        <motion.a
                            href="#contact-form"
                            className="btn btn-primary btn-lg rounded-xl"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}>
                            <Mail size={18} />
                            Send a Message
                        </motion.a>

                        <motion.a
                            href="tel:+8801712345678"
                            className="btn btn-outline btn-lg rounded-xl"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}>
                            <Phone size={18} />
                            Call Us
                        </motion.a>
                    </motion.div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-8 mt-10">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: 0.45 + index * 0.15,
                                }}
                                whileHover={{ y: -5 }}>
                                <h2 className={`text-3xl font-black ${stat.className}`}>
                                    {stat.value}
                                </h2>

                                <p className="text-sm text-gray-500 mt-1">
                                    {stat.label}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

