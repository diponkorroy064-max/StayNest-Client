"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined, FaStar,} from "react-icons/fa";
import { getRecentlyAddedProperties } from "@/lib/api/all-properties/properties";


export default function RecentlyAddedProperties() {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                setLoading(true);
                const data = await getRecentlyAddedProperties();

                setProperties(data || []);
            } catch (error) {
                console.error("Failed to load recent properties:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProperties();
    }, []);

    return (
        <section className="py-12 sm:py-16 md:py-20 bg-base-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Heading */}
                <div className="text-center mb-10 sm:mb-12 md:mb-14">

                    <span className="text-primary font-semibold uppercase tracking-[3px] text-sm">
                        New Listings
                    </span>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3">
                        Recently Added Properties
                    </h2>

                    <p className="mt-4 text-default-500 leading-7 max-w-2xl mx-auto">
                        Browse the newest verified properties added to StayNest.
                        Find apartments, villas, and family homes that perfectly
                        match your lifestyle.
                    </p>

                    <Link
                        href="/allProperties"
                        className="btn btn-outline rounded-xl mt-5"
                    >
                        View All Properties
                    </Link>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="flex justify-center py-16">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                )}

                {/* No properties */}
                {!loading && properties.length === 0 && (
                    <div className="text-center py-16 text-base-content/60">
                        <p className="font-semibold">
                            No recently added properties found.
                        </p>
                    </div>
                )}

                {/* Property Cards */}
                {!loading && properties.length > 0 && (
                    <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 xl:grid-cols-4">

                        {properties.map((property, index) => (
                            <motion.div
                                key={property._id}
                                initial={{
                                    opacity: 0,
                                    y: 40,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.1,
                                }}
                                viewport={{
                                    once: true,
                                }}
                                whileHover={{
                                    y: -10,
                                }}
                                className="group overflow-hidden rounded-3xl bg-base-100 shadow-md hover:shadow-2xl transition-all duration-300 border border-base-200"
                            >

                                {/* Image */}
                                <div className="relative h-64 sm:h-72 overflow-hidden">

                                    <Image
                                        src={
                                            property.images?.[0] ||
                                            "/placeholder-property.jpg"
                                        }
                                        alt={
                                            property.title ||
                                            "Property"
                                        }
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                                        className="object-cover transition duration-500 group-hover:scale-110"
                                    />

                                    {/* Gradient */}
                                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />

                                    {/* New Badge */}
                                    <span className="absolute left-5 top-5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">
                                        New
                                    </span>

                                    {/* Rating */}
                                    <div className="absolute right-5 top-5 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-sm font-semibold text-black">
                                        <FaStar className="text-yellow-500" />
                                        {property.rating || "5.0"}
                                    </div>

                                    {/* Price */}
                                    <div className="absolute bottom-5 left-5">
                                        <h3 className="text-2xl font-bold text-white">
                                            ৳{Number(
                                                property.rentAmount || 0
                                            ).toLocaleString()}

                                            <span className="text-sm font-normal">
                                                /month
                                            </span>
                                        </h3>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-5 sm:p-6">

                                    <h3 className="text-xl font-bold truncate">
                                        {property.title}
                                    </h3>

                                    {/* Location */}
                                    <p className="mt-2 flex items-center gap-2 text-default-500">
                                        <FaMapMarkerAlt className="text-primary shrink-0" />

                                        <span className="truncate">
                                            {property.location}
                                        </span>
                                    </p>

                                    {/* Features */}
                                    <div className="mt-6 flex justify-between gap-2 border-y border-base-300 py-4 text-xs sm:text-sm">

                                        <div className="flex items-center gap-1.5">
                                            <FaBed className="text-primary" />
                                            {property.bedrooms || 0} Beds
                                        </div>

                                        <div className="flex items-center gap-1.5">
                                            <FaBath className="text-primary" />
                                            {property.bathrooms || 0} Baths
                                        </div>

                                        <div className="flex items-center gap-1.5">
                                            <FaRulerCombined className="text-primary" />
                                            {property.size || "N/A"}
                                        </div>

                                    </div>

                                    {/* Details */}
                                    <Link
                                        href={`/allProperties/${property._id}`}
                                        className="btn btn-primary w-full mt-6 rounded-xl"
                                    >
                                        View Details
                                    </Link>

                                </div>
                            </motion.div>
                        ))}

                    </div>
                )}
            </div>
        </section>
    );
}
