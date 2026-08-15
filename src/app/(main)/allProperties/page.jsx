"use client";
import React, { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, RefreshCw, DollarSign} from "lucide-react";
import { toast } from "react-toastify";
import { getPropertiesData } from "@/lib/api/all-properties/properties";
import PropertyCard from "@/components/home/PropertyCard";


export default function AllPropertiesPage() {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    // Filters---
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedType, setSelectedType] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const propertyTypes = ["Apartment", "House", "Studio", "Villa"];

    // Load properties---
    useEffect(() => {
        const loadProperties = async () => {
            try {
                setLoading(true);
                const data = await getPropertiesData();
                // console.log("data from all properties page:", data);
                setProperties(data || []);
            } catch (err) {
                console.error(err);
                toast.error("Failed to load listings.");
            } finally {
                setLoading(false);
            }
        };
        loadProperties();
    }, []);


    // Filter properties---
    const filteredProperties = useMemo(() => {
        let result = [...properties];
        // Search---
        if (searchQuery.trim() !== "") {
            const search = searchQuery.toLowerCase();
            result = result.filter((property) =>property.title?.toLowerCase().includes(search) || property.location?.toLowerCase().includes(search));
        }

        // Property type---
        if (selectedType) {
            result = result.filter((property) =>property.propertyType === selectedType);
        }

        // Maximum rent---
        if (maxPrice !== "") {
            const max = maxPrice;
            result = result.filter((property) =>property.rentAmount <= max);
        }
        return result;
    }, [
        properties,
        searchQuery,
        selectedType,
        maxPrice,
    ]);

    // Reset filters---
    const handleReset = () => {
        setSearchQuery("");
        setSelectedType("");
        setMaxPrice("");
    };

    return (
        <div className="min-h-screen bg-base-200 text-base-content py-8 px-4 md:px-8">

            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex justify-between items-center flex-wrap gap-3 border-b border-gray-300 pb-6">

                    <div className="text-center md:text-left">

                        <h1 className="text-3xl md:text-4xl font-extrabold">
                            Explore Accommodations
                        </h1>

                        <p className="text-sm text-neutral-500 mt-2">
                            Find and filter through verified rental
                            properties contextually.
                        </p>

                    </div>

                    <div className="text-sm md:text-3xl font-extrabold border border-gray-900 p-3 md:p-5 rounded-md shadow bg-base-300">

                        Total Property:{" "}
                        {filteredProperties.length}

                    </div>

                </div>

                {/* Filters */}
                <div className="bg-base-100 p-5 rounded-2xl shadow-md border border-gray-300 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">

                    {/* Search */}
                    <div className="form-control w-full">

                        <label className="label py-1">

                            <span className="label-text font-semibold flex items-center gap-1.5">

                                <Search className="w-3.5 h-3.5" />

                                Search

                            </span>

                        </label>

                        <input
                            type="text"
                            placeholder="Location or title..."
                            value={searchQuery}
                            onChange={(e) =>
                                setSearchQuery(e.target.value)
                            }
                            className="input input-bordered w-full rounded-xl focus:outline-primary bg-base-100"
                        />

                    </div>

                    {/* Property Type */}
                    <div className="form-control w-full">

                        <label className="label py-1">

                            <span className="label-text font-semibold flex items-center gap-1.5">

                                <SlidersHorizontal className="w-3.5 h-3.5" />

                                Type

                            </span>

                        </label>

                        <select
                            value={selectedType}
                            onChange={(e) =>
                                setSelectedType(e.target.value)
                            }
                            className="select select-bordered w-full rounded-xl focus:outline-primary font-medium"
                        >

                            <option value="">
                                All Structural Types
                            </option>

                            {propertyTypes.map((type) => (
                                <option key={type} value={type}>
                                    {type}
                                </option>
                            ))}

                        </select>

                    </div>

                    {/* Max Rent */}
                    <div className="form-control w-full">

                        <label className="label py-1">

                            <span className="label-text font-semibold flex items-center gap-1.5">

                                <DollarSign className="w-3.5 h-3.5" />

                                Max Rent

                            </span>

                        </label>

                        <input
                            type="number"
                            placeholder="Max budget..."
                            value={maxPrice}
                            onChange={(e) =>
                                setMaxPrice(e.target.value)
                            }
                            className="input input-bordered w-full rounded-xl focus:outline-primary bg-base-100"
                        />

                    </div>

                    {/* Reset */}
                    <button
                        type="button"
                        onClick={handleReset}
                        className="btn btn-outline btn-neutral rounded-xl w-full flex items-center gap-2 normal-case font-bold h-12"
                    >

                        <RefreshCw className="w-4 h-4" />

                        Reset Filters

                    </button>

                </div>

                {/* Content */}
                {loading ? (

                    <div className="flex flex-col items-center justify-center py-20">

                        <span className="loading loading-spinner loading-lg text-primary"></span>

                    </div>

                ) : filteredProperties.length === 0 ? (

                    <div className="text-center py-20 bg-base-100 rounded-3xl border border-base-300 shadow-sm">

                        <p className="text-lg font-bold text-neutral-500">
                            No properties found matching criteria.
                        </p>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                        {filteredProperties.map((property) => (

                            <PropertyCard
                                key={property._id}
                                property={property}
                            />

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}
