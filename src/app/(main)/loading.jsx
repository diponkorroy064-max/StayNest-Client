"use client";
import { HashLoader } from "react-spinners";
import { Home, Building2 } from "lucide-react";


export default function Loading() {
    return (
        <div className="min-h-screen bg-linear-to-br from-base-200 via-base-100 to-primary/10 flex items-center justify-center px-4">

            <div className="text-center">

                {/* Logo */}
                <div className="relative inline-flex mb-8">

                    <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl animate-pulse"></div>

                    <div className="relative w-24 h-24 rounded-full bg-primary text-white flex items-center justify-center shadow-2xl">
                        <Building2 size={42} className="animate-bounce" />
                    </div>

                </div>

                {/* App Name */}
                <h1 className="text-5xl font-black tracking-wide">
                    Stay<span className="text-primary">Nest</span>
                </h1>

                {/* Subtitle */}
                <p className="text-gray-500 mt-3 text-lg">
                    Preparing your perfect rental experience...
                </p>

                {/* Loader */}
                <div className="flex justify-center mt-10">
                    <HashLoader
                        color="#3B82F6"
                        size={60}
                        speedMultiplier={1.2}
                    />
                </div>

                {/* Loading Text */}
                <div className="mt-8 flex justify-center items-center gap-2 text-gray-500 font-semibold">

                    <span>Loading</span>

                    <span className="loading loading-dots loading-md text-primary"></span>

                </div>

                {/* Bottom Info */}
                <div className="mt-10 text-sm text-gray-400">
                    Finding the best properties for you...
                </div>

            </div>

        </div>
    );
}
