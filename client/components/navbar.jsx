import Link from "next/link";

export default function Navbar() {

    return (

        <div className="bg-[#8a3ffc] text-white p-4 flex flex-col md:flex-row gap-4 md:items-center justify-between shadow-sm">

            <h1 className="text-2xl font-bold tracking-wide">
                Munchies
            </h1>

            <div className="flex flex-wrap gap-3 md:gap-5">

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

                <Link href="/cart">
                    <button className="cursor-pointer hover:text-amber-200">
                        Cart
                    </button>
                </Link>

                <Link href="/bookings">
                    <button className="cursor-pointer hover:text-amber-200">
                        Bookings
                    </button>
                </Link>

                <Link href="/dashboard">
                    <button className="cursor-pointer hover:text-amber-200">
                        Dashboard
                    </button>
                </Link>

            </div>

        </div>

    );

}
