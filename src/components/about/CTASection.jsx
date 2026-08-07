"use client";
import Link from "next/link";
import { ArrowRight, Building2, PhoneCall } from "lucide-react";


export default function CTASection() {
    return (
        <section className="py-10 bg-linear-to-r from-primary via-secondary to-primary text-white">
            <div className="container mx-auto px-4">

                <div className="max-w-5xl mx-auto rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-10 md:p-16 text-center">

                    {/* Badge */}
                    <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/20 text-sm font-semibold">
                        <Building2 className="w-4 h-4" />
                        Join Thousands of Happy Renters
                    </span>

                    {/* Heading */}
                    <h2 className="text-4xl md:text-5xl font-black mt-6 leading-tight">
                        Find Your Perfect Home
                        <br />
                        <span className="text-yellow-300">
                            With StayNest Today
                        </span>
                    </h2>

                    {/* Description */}
                    <p className="mt-6 max-w-2xl mx-auto text-white/90 leading-relaxed">
                        Discover verified rental properties, connect with trusted
                        property owners, and enjoy a seamless booking experience.
                        Whether you are searching for your next home or listing
                        your property, StayNest makes the process simple, secure,
                        and hassle-free.
                    </p>

                    {/* Buttons */}
                    <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">

                        <Link
                            href="/allProperties"
                            className="btn bg-white text-primary hover:bg-gray-100 border-none rounded-full px-8 font-bold"
                        >
                            Browse Properties
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            href="/contact"
                            className="btn btn-outline border-white text-white hover:bg-white hover:text-primary rounded-full px-8 font-bold"
                        >
                            <PhoneCall size={18} />
                            Contact Us
                        </Link>

                    </div>

                    {/* Bottom Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-14 pt-10 border-t border-white/20">

                        <div>
                            <h3 className="text-3xl font-black">500+</h3>
                            <p className="text-white/80 text-sm mt-1">
                                Properties
                            </p>
                        </div>

                        <div>
                            <h3 className="text-3xl font-black">1.2K+</h3>
                            <p className="text-white/80 text-sm mt-1">
                                Happy Users
                            </p>
                        </div>

                        <div>
                            <h3 className="text-3xl font-black">850+</h3>
                            <p className="text-white/80 text-sm mt-1">
                                Bookings
                            </p>
                        </div>

                        <div>
                            <h3 className="text-3xl font-black">4.9★</h3>
                            <p className="text-white/80 text-sm mt-1">
                                Customer Rating
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}
