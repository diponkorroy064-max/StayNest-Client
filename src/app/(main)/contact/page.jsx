"use client";
import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import ContactFAQ from "@/components/contact/ContactFAQ";
import ContactMap from "@/components/contact/ContactMap";


export default function ContactPage() {
    return (
        <div className="min-h-screen bg-base-200">

            {/* Hero */}
            <ContactHero />

            {/* Contact Information + Form */}
            <section id="contact-form" className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid lg:grid-cols-2 gap-10">
                    <ContactInfo />
                    <ContactForm />
                </div>
            </section>

            {/* FAQ */}
            <ContactFAQ />

            {/* Map */}
            <ContactMap />
        </div>
    );
}
