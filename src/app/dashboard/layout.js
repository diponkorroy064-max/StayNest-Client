'use client'
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import Navbar from "@/components/navbar/Navbar";
import { authClient } from "@/lib/auth-client";


export default function DashboardLayout({ children }) {
    const { data, isPending } = authClient.useSession();
    // console.log("data in layout", data);
    const user = data?.user;
    // console.log("user in layout", data?.user);
    const role = user?.role; // Later get from session
    // console.log(role);

    
    if (isPending) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }


    return (
        <div className="min-h-screen bg-gray-100">
            <DashboardSidebar user={user} role={role} />

            <div className="lg:ml-72">
                {/* <Navbar /> */}
                <main className="p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}

