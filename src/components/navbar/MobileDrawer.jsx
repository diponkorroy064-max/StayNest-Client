"use client";
import { useState } from "react";
import { Button } from "@heroui/react";
import { Bars } from "@gravity-ui/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";


export default function MobileDrawer({ links, user }) {
    const [isOpen, setIsOpen] = useState(false);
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
            <div className={`fixed top-20 left-0 w-full p-4 bg-blue-50 border-2 border-gray-700 rounded-xl shadow-xl z-500 transform transition-all duration-300 font-extrabold ${isOpen
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0 pointer-events-none"
                }`}>
                {links.map((link) => {
                    const isActive = pathname === link.href;

                    return (
                        <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className={`block px-4 py-3 text-sm border border-gray-400 rounded-xl mt-2 transition-colors duration-200 hover:bg-gray-400 ${isActive ? "bg-black text-white" : "text-gray-900"}`}>
                            {link.title}
                        </Link>
                    );
                })}

                {
                    !user ? (
                        <>
                            <Link href="/login">
                                <Button variant="danger" className="w-full justify-start px-5 rounded-xl mt-2">
                                    Login
                                </Button>
                            </Link>
                            <Link href="/register"><Button color="primary" className="w-full justify-start px-5 rounded-xl mt-2">Register</Button></Link>
                        </>
                    ) : (
                        <>
                                <Link className={`block px-4 py-3 text-sm font-extrabold transition-colors duration-200 border border-gray-400 rounded-xl mt-2 hover:bg-gray-400`} href={user?.role === 'tenant' ? navLinks.tenant : user?.role === 'owner' ? navLinks.owner : navLinks.admin}>
                                Dashboard
                            </Link>

                            <Button className="w-full justify-start px-5 rounded-xl mt-2" color="danger" variant="danger" onClick={async () => await authClient.signOut()}>Logout</Button>
                        </>
                    )}
            </div>
        </div>
    );
}
