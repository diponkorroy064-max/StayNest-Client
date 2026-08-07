"use client";
import { useState } from "react";
import { Button } from "@heroui/react";
import { Bars } from "@gravity-ui/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";


export default function MobileDrawer({ links, user }) {
    const [isOpen, setIsOpen] = useState(false);
    // const [open, setOpen] = useState(true);
    const pathname = usePathname();

    const navLinks = {
        tenant: "/dashboard/tenant",
        owner: "/dashboard/owner",
        admin: "/dashboard/admin"
    };

    return (
        <div className="relative">
            {/* Menu button */}
            <Button isIconOnly variant="light" onPress={() => setIsOpen(!isOpen)}>
                <Bars size={20} />
            </Button>

            {/* Overlay (click outside to close) */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Dropdown menu */}
            <div className={`fixed top-20 left-0 w-full bg-blue-50 border border-gray-200 shadow-xl z-500 transform transition-all duration-300 ${isOpen
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0 pointer-events-none"
                }`}>
                {links.map((link) => {
                    const isActive = pathname === link.href;

                    return (
                        <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className={` block px-4 py-3 text-sm font-medium transition-colors duration-200 hover:bg-gray-300 ${isActive ? "bg-black text-white" : "text-gray-700"}`}>
                            {link.title}
                        </Link>
                    );
                })}

                <Link
                    // onClick={() => setOpen(false)}
                    className={` block px-4 py-3 text-sm font-medium transition-colors duration-200 hover:bg-gray-200`} href={user?.role === 'tenant' ? navLinks.tenant : user?.role === 'owner' ? navLinks.owner : navLinks.admin}>
                    Dashboard
                </Link>
            </div>
        </div>
    );
}
