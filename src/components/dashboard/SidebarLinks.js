import { LayoutDashboard, Home, PlusCircle, Users, User, Heart, CreditCard, ClipboardList, MessageSquareText} from "lucide-react";

export const sidebarLinks = {
    tenant: [
        {
            name: "Dashboard",
            href: "/dashboard/tenant",
            icon: LayoutDashboard,
        },
        {
            name: "Favourites",
            href: "/dashboard/tenant/Favourites",
            icon: Heart,
        },
        {
            name: "My Bookings",
            href: "/dashboard/tenant/my-bookings",
            icon: Home,
        },
        {
            name: "Payment History",
            href: "/dashboard/tenant/payment-history",
            icon: CreditCard,
        },
        {
            name: "Profile",
            href: "/dashboard/tenant/profile",
            icon: User,
        },
    ],

    owner: [
        {
            name: "Dashboard",
            href: "/dashboard/owner",
            icon: LayoutDashboard,
        },
        {
            name: "Add Property",
            href: "/dashboard/owner/add-property",
            icon: PlusCircle,
        },
        {
            name: "My Properties",
            href: "/dashboard/owner/my-properties",
            icon: Home,
        },
        {
            name: "Booking Requests",
            href: "/dashboard/owner/booking-requests",
            icon: ClipboardList,
        },
        {
            name: "Profile",
            href: "/dashboard/owner/profile",
            icon: User,
        },
    ],

    admin: [
        {
            name: "Dashboard",
            href: "/dashboard/admin",
            icon: LayoutDashboard,
        },
        {
            name: "Users",
            href: "/dashboard/admin/users",
            icon: Users,
        },
        {
            name: "Properties",
            href: "/dashboard/admin/properties",
            icon: Home,
        },
        {
            name: "Bookings",
            href: "/dashboard/admin/bookings",
            icon: ClipboardList,
        },
        {
            name: "Transactions",
            href: "/dashboard/admin/transactions",
            icon: MessageSquareText,
        },
        {
            name: "Profile",
            href: "/dashboard/admin/profile",
            icon: User,
        },
    ],
};
