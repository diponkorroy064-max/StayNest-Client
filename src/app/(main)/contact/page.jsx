"use client";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import { Mail, Phone } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-base-200">

            {/* Hero */}
            <section className="relative overflow-hidden bg-linear-to-br from-primary/10 via-base-100 to-secondary/10 border-b border-base-300">

                {/* Background Blur */}
                <div className="absolute -top-24 -left-24 w-72 h-72 bg-primary/20 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-secondary/20 rounded-full blur-3xl"></div>

                <div className="relative max-w-7xl mx-auto px-6 py-12">

                    <div className="max-w-3xl md:max-w-5xl mx-auto text-center">

                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-semibold mb-6">
                            <Mail size={18} />
                            Contact StayNest
                        </div>

                        {/* Heading */}
                        <h1 className="text-5xl md:text-6xl font-black leading-tight">
                            We'd Love to
                            <span className="text-primary"> Hear From You</span>
                        </h1>

                        {/* Description */}
                        <p className="mt-6 text-lg text-gray-500 leading-8">
                            Whether you're searching for your next home, need assistance with
                            a booking, or have questions about your account, our dedicated
                            support team is here to help every step of the way.
                        </p>

                        {/* Buttons */}
                        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">

                            <a
                                href="#contact-form"
                                className="btn btn-primary btn-lg rounded-xl"
                            >
                                <Mail size={18} />
                                Send a Message
                            </a>

                            <a
                                href="tel:+8801712345678"
                                className="btn btn-outline btn-lg rounded-xl"
                            >
                                <Phone size={18} />
                                Call Us
                            </a>

                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-8 mt-10">

                            <div>
                                <h2 className="text-3xl font-black text-primary">24/7</h2>
                                <p className="text-sm text-gray-500 mt-1">
                                    Customer Support
                                </p>
                            </div>

                            <div>
                                <h2 className="text-3xl font-black text-success">500+</h2>
                                <p className="text-sm text-gray-500 mt-1">
                                    Properties Listed
                                </p>
                            </div>

                            <div>
                                <h2 className="text-3xl font-black text-warning">1000+</h2>
                                <p className="text-sm text-gray-500 mt-1">
                                    Happy Tenants
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* Contact Section */}
            <section className="max-w-7xl mx-auto px-4 py-16">

                <div className="grid lg:grid-cols-2 gap-10">

                    <ContactInfo />

                    <ContactForm />

                </div>

            </section>

            {/* FAQ */}
            <section className="max-w-5xl mx-auto pb-10">

                <h2 className="text-4xl font-black text-center mb-10">
                    Frequently Asked Questions
                </h2>

                <div className="space-y-4">

                    <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                        <input type="radio" name="faq" defaultChecked />

                        <div className="collapse-title font-bold">
                            How can I book a property?
                        </div>

                        <div className="collapse-content">
                            Browse available properties, click Book Now, complete the payment, and wait for owner approval.
                        </div>
                    </div>

                    <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                        <input type="radio" name="faq" />

                        <div className="collapse-title font-bold">
                            Can I cancel a booking?
                        </div>

                        <div className="collapse-content">
                            Yes. Cancellation depends on the owner's cancellation policy.
                        </div>
                    </div>

                    <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                        <input type="radio" name="faq" />

                        <div className="collapse-title font-bold">
                            Is online payment secure?
                        </div>

                        <div className="collapse-content">
                            Yes. StayNest uses Stripe to securely process all online payments.
                        </div>
                    </div>

                </div>
            </section>
            

            {/* map */}
            <section className="max-w-7xl mx-auto px-4 py-10">
                <div className="bg-base-100 rounded-3xl shadow-lg overflow-hidden border border-base-300">
                    <iframe
                        src="https://maps.google.com/maps?q=Dhaka%2C%20Bangladesh&t=&z=13&ie=UTF8&iwloc=&output=embed"
                        width="100%"
                        height="450"
                        loading="lazy"
                        className="w-full"
                    ></iframe>
                </div>
            </section>
        </div>
    );
}
