"use client";

import CountUp from "react-countup";
import {
    Building2,
    Users,
    CalendarCheck2,
    Star,
} from "lucide-react";

const achievements = [
    {
        id: 1,
        icon: Building2,
        value: 500,
        suffix: "+",
        title: "Properties Listed",
        description: "Verified apartments, houses, and commercial spaces.",
        color: "text-primary",
        bg: "bg-primary/10",
    },
    {
        id: 2,
        icon: Users,
        value: 1200,
        suffix: "+",
        title: "Happy Users",
        description: "Thousands of tenants and property owners trust StayNest.",
        color: "text-success",
        bg: "bg-success/10",
    },
    {
        id: 3,
        icon: CalendarCheck2,
        value: 850,
        suffix: "+",
        title: "Successful Bookings",
        description: "Secure bookings completed through our platform.",
        color: "text-warning",
        bg: "bg-warning/10",
    },
    {
        id: 4,
        icon: Star,
        value: 4.9,
        suffix: "/5",
        decimals: 1,
        title: "Customer Rating",
        description: "Excellent reviews from our growing community.",
        color: "text-secondary",
        bg: "bg-secondary/10",
    },
];

export default function Achievements() {
    return (
        <section className="py-20 bg-base-200">
            <div className="container mx-auto px-4">

                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-14">
                    <span className="badge badge-primary badge-outline px-5 py-3">
                        Our Achievements
                    </span>

                    <h2 className="text-4xl md:text-5xl font-black mt-5">
                        Trusted by Thousands
                    </h2>

                    <p className="mt-4 text-gray-500">
                        Our commitment to secure property rentals and excellent
                        customer service has helped StayNest become a trusted
                        platform for tenants and property owners.
                    </p>
                </div>

                {/* Achievement Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                    {achievements.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.id}
                                className="bg-base-100 rounded-3xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-base-300 text-center group"
                            >
                                <div
                                    className={`w-18 h-18 mx-auto rounded-full flex items-center justify-center ${item.bg}`}
                                >
                                    <Icon
                                        className={`${item.color} group-hover:scale-110 transition-transform`}
                                        size={36}
                                    />
                                </div>

                                <h3 className="text-4xl font-black mt-6 text-primary">
                                    <CountUp
                                        end={item.value}
                                        duration={2.5}
                                        decimals={item.decimals || 0}
                                    />
                                    {item.suffix}
                                </h3>

                                <h4 className="text-xl font-bold mt-3">
                                    {item.title}
                                </h4>

                                <p className="text-gray-500 mt-3 text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
}
