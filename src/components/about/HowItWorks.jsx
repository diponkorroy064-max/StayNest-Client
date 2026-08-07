"use client";
import { Search, Building2, CalendarCheck2, KeyRound} from "lucide-react";

const steps = [
    {
        id: "01",
        title: "Browse Properties",
        description:
            "Explore verified apartments, houses, and commercial spaces using smart search and filtering options.",
        icon: Search,
        color: "text-primary",
        bg: "bg-primary/10",
    },
    {
        id: "02",
        title: "Choose Your Home",
        description:
            "View property details, amenities, pricing, images, and location before making a booking request.",
        icon: Building2,
        color: "text-success",
        bg: "bg-success/10",
    },
    {
        id: "03",
        title: "Book & Pay Securely",
        description:
            "Complete your booking with our secure payment system and receive instant confirmation.",
        icon: CalendarCheck2,
        color: "text-warning",
        bg: "bg-warning/10",
    },
    {
        id: "04",
        title: "Move Into Your Stay",
        description:
            "After owner approval, your booking is confirmed and you're ready to move into your new home.",
        icon: KeyRound,
        color: "text-secondary",
        bg: "bg-secondary/10",
    },
];


export default function HowItWorks() {
    return (
        <section className="py-15 bg-base-200">
            <div className="container mx-auto px-4">

                {/* Section Header */}
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <span className="badge badge-primary badge-outline px-5 py-3">
                        How It Works
                    </span>

                    <h2 className="text-4xl md:text-5xl font-black mt-5">
                        Rent Your Perfect Property
                        <span className="text-primary"> in 4 Easy Steps</span>
                    </h2>

                    <p className="mt-5 text-gray-500 leading-relaxed">
                        StayNest makes finding and booking rental properties
                        simple, secure, and hassle-free. Follow these easy
                        steps to discover your next home.
                    </p>
                </div>

                {/* Timeline */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">

                    {steps.map((step) => {
                        const Icon = step.icon;

                        return (
                            <div
                                key={step.id}
                                className="relative bg-base-100 rounded-2xl p-8 border border-gray-300 hover:shadow-xl transition-all duration-300 group">
                                {/* Step Number */}
                                <span className="absolute top-5 right-5 text-5xl font-black text-base-300">
                                    {step.id}
                                </span>

                                {/* Icon */}
                                <div
                                    className={`w-18 h-18 rounded-full flex items-center justify-center ${step.bg}`}>
                                    <Icon size={34} className={`${step.color} group-hover:scale-110 transition-transform`}/>
                                </div>

                                {/* Title */}
                                <h3 className="text-2xl font-bold mt-6">
                                    {step.title}
                                </h3>

                                {/* Description */}
                                <p className="mt-4 text-gray-500 leading-relaxed text-sm">
                                    {step.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
