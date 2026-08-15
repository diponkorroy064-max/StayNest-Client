"use client";
import { motion } from "framer-motion";

const faqs = [
    {
        question: "How can I book a property?",
        answer:
            "Browse available properties, click Book Now, complete the payment, and wait for owner approval.",
    },
    {
        question: "Can I cancel a booking?",
        answer:
            "Yes. Cancellation depends on the owner's cancellation policy.",
    },
    {
        question: "Is online payment secure?",
        answer:
            "Yes. StayNest uses Stripe to securely process all online payments.",
    },
];

export default function ContactFAQ() {
    return (
        <section className="max-w-5xl mx-auto px-4 pb-10">
            <motion.h2
                className="text-4xl font-black text-center mb-10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}>
                Frequently Asked Questions
            </motion.h2>

            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <motion.div
                        key={faq.question}
                        className="collapse collapse-arrow bg-base-100 border border-base-300"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                            duration: 0.5,
                            delay: index * 0.15,
                        }}
                        whileHover={{
                            scale: 1.01,
                        }}>
                        <input
                            type="radio"
                            name="faq"
                            defaultChecked={index === 0}
                        />

                        <div className="collapse-title font-bold">
                            {faq.question}
                        </div>

                        <div className="collapse-content text-gray-500 leading-7">
                            {faq.answer}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
