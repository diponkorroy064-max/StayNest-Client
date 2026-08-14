import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { getUserSession, requireRole } from "@/lib/core/session";


export default async function DashboardLayout({ children }) {
    const user = await getUserSession()
    // console.log("USER in DashboardLayout", user);
    const role = user?.role;
    // console.log("ROLE in DashboardLayout", role);
    await requireRole(role)
   

    return (
        <div className="min-h-screen bg-gray-100">
            <DashboardSidebar user={user} role={role} />

            <div className="lg:ml-72">
                <main className="p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}

