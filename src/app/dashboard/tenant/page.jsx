"use client";
import React, { useEffect, useState } from "react";
import { Home, Calendar, Wallet, Heart, ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import { toast } from "react-toastify";
import { useSession } from "@/lib/auth-client";
import { getFavouritesByEmail } from "@/lib/api/all-properties/favourites";
import { getBookingsByEmail } from "@/lib/api/all-properties/booking";


export default function TenantDashboardHome() {
    const [loading, setLoading] = useState(true);
    const [favoritesCount, setFavoritesCount] = useState(0);
    const [activeLeasesCount, setActiveLeasesCount] = useState(0);
    const [recentBookings, setRecentBookings] = useState([]);
    const [totalRentPaid, setTotalRentPaid] = useState(0);

    const session = useSession();
    const currentUser = session?.data?.user;

    useEffect(() => {
        const fetchDashboardData = async () => {
            if (!currentUser?.email) return;

            try {
                setLoading(true);
                // Get Favourite Properties---
                const favourites = await getFavouritesByEmail(currentUser.email);

                setFavoritesCount(favourites?.length || 0);
                // console.log("Favourites data:", favourites);

                // Get Tenant Bookings---
                const bookings = await getBookingsByEmail(currentUser.email);
                // console.log("Bookings data:", bookings);

                const bookingList = bookings;
                setRecentBookings(bookingList);

                // Only Approved Bookings---
                const approvedBookings = bookingList.filter((booking) => booking.bookingStatus === "Confirmed");

                // Active Rentals Count---
                setActiveLeasesCount(approvedBookings.length);

                // Calculate Total Rent---
                const payment = approvedBookings.reduce(
                    (total, booking) => {
                        const amount =
                            Number(booking.rentAmount) ||
                            Number(booking.amount) ||
                            Number(booking.payAmount) ||
                            0;

                        return total + amount;
                    },
                    0
                );

                setTotalRentPaid(payment);

                console.log(
                    "Approved bookings:",
                    approvedBookings
                );

                console.log(
                    "Total rent paid:",
                    payment
                );

            } catch (err) {
                console.error(
                    "Tenant dashboard error:",
                    err
                );

                toast.error(
                    err.message ||
                    "Failed to load dashboard data."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, [currentUser?.email]);

    // Loading State---
    if (loading) {
        return (
            <div className="min-h-screen bg-base-200 flex items-center justify-center">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    // Dashboard Data---
    const data = {
        activeLeasesCount,
        totalRentPaid,
        favoritesCount,
        recentBookings,

        // Upcoming payment is not connected
        // to your payment system yet.
        nextPayment: {
            amount: 0,
            dueDate: "N/A",
            status: "Pending",
        },
    };
    // console.log("Data in tenant dashboard:", data);


    return (
        <div className="text-base-content">
            <div className="max-w-6xl mx-auto space-y-6">

                {/* Welcome Header---- */}
                <div className="bg-base-100 p-6 rounded-2xl border border-base-300 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">

                    <div>
                        <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
                            <Home className="text-primary w-6 h-6" />

                            Welcome Back,{" "}
                            {currentUser?.name || "Tenant"}
                        </h1>

                        <p className="text-sm font-semibold text-neutral-400 mt-0.5">
                            Manage your active rentals, lease statements,
                            and property interactions.
                        </p>
                    </div>

                    <div className="text-xs bg-primary/10 text-primary font-black px-3 py-1.5 rounded-xl flex items-center gap-1">
                        Profile Verified
                    </div>
                </div>


                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                    {/* Active Rentals */}
                    <div className="bg-base-100 border border-base-300 p-5 rounded-2xl shadow-sm flex items-center gap-4">

                        <div className="p-3 bg-primary/10 rounded-xl text-primary">
                            <Home className="w-6 h-6" />
                        </div>

                        <div>
                            <p className="text-xs text-neutral-400 font-bold uppercase tracking-wider">
                                Active Rentals
                            </p>

                            <h3 className="text-2xl font-black">
                                {data.activeLeasesCount} Unit(s)
                            </h3>
                        </div>

                    </div>


                    {/* Total Rent */}
                    <div className="bg-base-100 border border-base-300 p-5 rounded-2xl shadow-sm flex items-center gap-4">

                        <div className="p-3 bg-success/10 rounded-xl text-success">
                            <Wallet className="w-6 h-6" />
                        </div>

                        <div>
                            <p className="text-xs text-neutral-400 font-bold uppercase tracking-wider">
                                Total Rent Settled
                            </p>

                            <h3 className="text-2xl font-black">
                                ৳ {data.totalRentPaid.toLocaleString()}
                            </h3>
                        </div>

                    </div>


                    {/* Favourite Properties */}
                    <div className="bg-base-100 border border-base-300 p-5 rounded-2xl shadow-sm flex items-center gap-4">

                        <div className="p-3 bg-error/10 rounded-xl text-error">
                            <Heart className="w-6 h-6" />
                        </div>

                        <div>
                            <p className="text-xs text-neutral-400 font-bold uppercase tracking-wider">
                                Saved Shortcuts
                            </p>

                            <h3 className="text-2xl font-black">
                                {data.favoritesCount} Saved
                            </h3>
                        </div>

                    </div>

                </div>


                {/* =====================================
                    Lower Section
                ====================================== */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* =================================
                        Upcoming Statement
                    ================================== */}
                    <div className="bg-base-100 border border-base-300 p-6 rounded-2xl shadow-sm lg:col-span-1 flex flex-col justify-between space-y-4">

                        <div>
                            <h3 className="text-lg font-black tracking-tight">
                                Upcoming Statement
                            </h3>

                            <p className="text-xs font-semibold text-neutral-400 mt-0.5">
                                Your incoming monthly installment breakdown.
                            </p>
                        </div>


                        <div className="bg-base-200 p-4 border rounded-2xl space-y-3">

                            <div className="flex justify-between items-center">

                                <span className="text-sm font-bold text-neutral-500">
                                    Rent Charge
                                </span>

                                <span className="text-xl font-black text-primary">
                                    ৳ {data.nextPayment.amount}
                                </span>

                            </div>


                            <div className="flex justify-between items-center border-t border-base-300 pt-2 text-xs">

                                <span className="font-bold text-neutral-400 flex items-center gap-1">
                                    <Calendar className="w-3.5 h-3.5" />

                                    Due By
                                </span>

                                <span className="font-extrabold">
                                    {data.nextPayment.dueDate}
                                </span>

                            </div>

                        </div>


                        {data.activeLeasesCount > 0 ? (

                            <div className="alert bg-warning/10 text-warning border border-warning/20 text-xs font-bold rounded-xl flex items-center gap-2">

                                <AlertCircle className="w-4 h-4 shrink-0" />

                                Action required before cutoff limit.

                            </div>

                        ) : (

                            <div className="alert bg-success/10 text-success border border-success/20 text-xs font-bold rounded-xl flex items-center gap-2">

                                <CheckCircle2 className="w-4 h-4 shrink-0" />

                                No active rental obligations.

                            </div>

                        )}

                    </div>


                    {/* =================================
                        Booking Applications
                    ================================== */}
                    <div className="bg-base-100 border border-base-300 p-6 rounded-2xl shadow-sm lg:col-span-2 space-y-4">

                        <h3 className="text-lg font-black tracking-tight flex items-center gap-2">

                            <ArrowUpRight className="w-5 h-5 text-primary" />

                            Active System Application Status

                        </h3>


                        {data.recentBookings.length === 0 ? (

                            <div className="p-8 text-center text-neutral-400 font-bold text-sm bg-base-200 rounded-2xl border border-dashed border-base-300">

                                You have not filed any property booking request yet.

                            </div>

                        ) : (

                            <div className="space-y-3">

                                {data.recentBookings
                                    .slice(0, 3)
                                    .map((booking) => (

                                        <div
                                            key={booking._id}
                                            className="p-4 bg-base-200 rounded-xl border border-base-300 flex flex-col sm:flex-row justify-between sm:items-center gap-3"
                                        >

                                            {/* Booking Information */}
                                            <div>

                                                <p className="font-bold text-base-content">
                                                    {booking.title ||
                                                        booking.propertyTitle ||
                                                        "Property Booking"}
                                                </p>

                                                <p className="text-xs text-neutral-400 mt-1">
                                                    Move-in:{" "}
                                                    {booking.moveInDate ||
                                                        "N/A"}
                                                </p>

                                                {booking.rentAmount && (
                                                    <p className="text-xs text-neutral-400 mt-1">
                                                        Rent: ৳{" "}
                                                        {Number(
                                                            booking.rentAmount
                                                        ).toLocaleString()}
                                                    </p>
                                                )}

                                            </div>


                                            {/* Booking Status */}
                                            <div>

                                                {booking.bookingStatus === "Confirmed" ? (
                                                    <span className="badge badge-success text-white font-bold rounded-lg">
                                                        Confirmed
                                                    </span>

                                                ) : booking.bookingStatus ===
                                                    "Pending" ? (
                                                    <span className="badge badge-error text-white font-bold rounded-lg">
                                                        Pending
                                                    </span>
                                                ) : (
                                                    <span className="badge badge-warning font-bold rounded-lg">
                                                        {booking.bookingStatus}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
