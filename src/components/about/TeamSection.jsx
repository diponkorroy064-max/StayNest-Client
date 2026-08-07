"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const team = [
    {
        name: "John Smith",
        role: "Founder",
        image: "https://images.unsplash.com/photo-1604822064782-86b012c1a8f7",
    },
    {
        name: "Sarah Wilson",
        role: "Marketing",
        image: "https://media.istockphoto.com/id/2209000782/photo/portrait-of-happy-businesswomen-wearing-yellow-shirt-with-arms-crossed.jpg",
    },
    {
        name: "David Brown",
        role: "Property Manager",
        image: "https://media.istockphoto.com/id/1364917563/photo/businessman-smiling-with-arms-crossed-on-white-background.jpg",
    },
];


export default function TeamSection() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-5">

                <div className="text-center mb-14">
                    <h2 className="text-4xl font-bold">
                        Meet Our Team
                    </h2>
                    <p className="text-gray-600 mt-3">
                        Passionate people behind HomeHaven.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-10">

                    {team.map((member, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -8 }}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: index * .2 }}
                            viewport={{ once: true }}
                            className="bg-pink-50 rounded-3xl overflow-hidden shadow">
                            <Image width={400} height={400}
                                alt={member.name}
                                src={member.image}
                                className="w-full h-80"
                            />

                            <div className="p-6 text-center">
                                <h3 className="text-xl font-bold">
                                    {member.name}
                                </h3>

                                <p className="text-pink-500">
                                    {member.role}
                                </p>
                            </div>
                        </motion.div>
                    ))}

                </div>

            </div>
        </section>
    );
}

