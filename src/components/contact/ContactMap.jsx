"use client";
import { motion } from "framer-motion";

export default function ContactMap() {
    return (
        <section className="max-w-7xl mx-auto px-4 py-10">
            <motion.div
                className="bg-base-100 rounded-3xl shadow-lg overflow-hidden border border-base-300"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
                whileHover={{ scale: 1.01 }}>
                <iframe
                    src="https://maps.google.com/maps?q=Dhaka%2C%20Bangladesh&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="450"
                    loading="lazy"
                    className="w-full"
                    title="StayNest location in Dhaka, Bangladesh"
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </motion.div>
        </section>
    );
}
