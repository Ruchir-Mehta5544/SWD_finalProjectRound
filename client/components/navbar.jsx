"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {

    const [user, setUser] = useState(null);

    useEffect(() => {
        const timeout = setTimeout(() => {
            const storedUser = localStorage.getItem("user");

            if (storedUser) {
                setUser(JSON.parse(storedUser));
            }
        }, 0);

        return () => clearTimeout(timeout);
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        window.location.href = "/login";
    };
    const navLinkStyle =
        "cursor-pointer relative transition-all duration-300 hover:text-amber-200 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full";
    return (

        <div className="bg-[#C65A1E] text-white p-4 flex flex-col md:flex-row gap-4 md:items-center justify-between shadow-lg backdrop-blur-sm sticky top-0 z-50">
            <Link href="/">
                <h1 className="text-2xl font-bold tracking-wide">
                    Munchies
                </h1>
            </Link>

            <div className="flex flex-wrap gap-3 md:gap-5 items-center">

                {
                    !user && (
                        <>
                            <Link href="/login">
                                <button className="cursor-pointer hover:text-amber-200">
                                    Login
                                </button>
                            </Link>

                            <Link href="/register">
                                <button className="cursor-pointer hover:text-amber-200">
                                    Register
                                </button>
                            </Link>
                        </>
                    )
                }

                <Link href="/cart">
                    <button className={navLinkStyle}>
                        Cart
                    </button>
                </Link>

                <Link href="/bookings">
                    <button className={navLinkStyle}>
                        Bookings
                    </button>
                </Link>

                {
                    (user?.role === "owner" || user?.role === "admin") && (
                        <Link href="/dashboard">
                            <button className="cursor-pointer hover:text-amber-200">
                                Owner
                            </button>
                        </Link>
                    )
                }

                {
                    user?.role === "admin" && (
                        <Link href="/admin">
                            <button className="cursor-pointer hover:text-amber-200">
                                Admin
                            </button>
                        </Link>
                    )
                }

                {
                    user && (
                        <button
                            onClick={logout}
                            className="cursor-pointer bg-white/15 hover:bg-white/25 px-3 py-1 rounded-lg"
                        >
                            Logout
                        </button>
                    )
                }

            </div>

        </div>

    );

}
