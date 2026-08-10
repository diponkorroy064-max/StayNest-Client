"use client";
import Link from "next/link";
import { Menu, House, ArrowLeft } from "lucide-react";
import { Avatar } from "@heroui/react";


export default function DashboardNavbar({ user, role, setOpen }) {
    const dashboardTitle = role === "admin" ? "Admin Dashboard" : role === "owner" ? "Owner Dashboard" : "Tenant Dashboard";

    // console.log("user in dashboard navbar", user);
    // console.log("role in dashboard navbar", role);

    return (
        <header className="sticky top-0 z-40 bg-base-100 border-b border-base-content/20 shadow-sm md:ml-72">

            <div className="flex items-center justify-between px-4 py-5">

                {/* Left */}
                <div className="flex items-center gap-3">
                    <Link href="/" className="inline-flex items-center gap-2 rounded-md border border-base-300 hover:border-gray-900 bg-base-100 px-4 py-2 text-sm font-semibold text-base-content shadow-sm transition hover:bg-base-200">
                        <ArrowLeft size={18} />
                        <span>Back to Home</span>
                    </Link>

                    <div>
                        <h2 className="font-bold text-lg">
                            {dashboardTitle}
                        </h2>

                        <p className="text-xs text-base-content/60">
                            Manage everything from one place
                        </p>
                    </div>
                </div>

                
                {/* Right */}
                <div className="flex items-center gap-3">

                    <div className="hidden sm:block text-right space-y-1.5">
                        <h3 className="font-bold text-md">
                            {user?.name}
                        </h3>

                        <span className="badge badge-outline badge-primary badge-sm capitalize">
                            {role}
                        </span>
                    </div>

                    <Avatar>
                        <Avatar.Image
                            alt="Blue"
                            src={user?.image}
                        />
                        <Avatar.Fallback>B</Avatar.Fallback>
                    </Avatar>

                    <button onClick={() => setOpen(true)} className="btn btn-circle btn-outline btn-primary flex md:hidden">
                        <Menu size={22} />
                    </button>
                </div>
            </div>
        </header>
    );
}

