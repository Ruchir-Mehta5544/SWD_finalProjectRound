"use client";

import { useEffect, useState } from "react";

import API from "../../../services/api";

export default function OwnerBookingsPage() {

    const [bookings, setBookings] = useState([]);

    async function fetchBookings() {

        try {

            const token = localStorage.getItem("token");

            const response = await API.get(
                "/booking/owner-bookings",
                {
                    headers: {
                        authorization: token
                    }
                }
            );

            setBookings(response.data);

        } catch(err) {

            console.log(err);

        }

    }

    useEffect(() => {

        const timeout = setTimeout(() => {
            fetchBookings();
        }, 0);

        return () => clearTimeout(timeout);

    }, []);

    const updateStatus = async (
        bookingId,
        status
    ) => {

        try {

            const token = localStorage.getItem("token");

            await API.put(
                `/booking/status/${bookingId}`,
                {
                    status
                },
                {
                    headers: {
                        authorization: token
                    }
                }
            );

            fetchBookings();

        } catch(err) {

            console.log(err);

        }

    };

    return (

        <div className="min-h-screen bg-[#fff7ed] p-6 md:p-10">

            <h1 className="text-4xl font-bold text-[#9a3412] mb-10">

                Store Orders

            </h1>

            <div className="space-y-5">

                {
                    bookings.map((booking) => (

                        <div
                            key={booking._id}
                            className="bg-white border border-amber-100 shadow-sm rounded-lg p-5"
                        >

                            <h2 className="text-2xl font-bold">

                                {booking.user.name}

                            </h2>

                            <p>

                                Status:
                                {" "}
                                {booking.status}

                            </p>

                            <p>

                                ₹{booking.totalAmount}

                            </p>

                            <div className="flex gap-3 mt-4">

                                <button
                                    onClick={() =>
                                        updateStatus(
                                            booking._id,
                                            "accepted"
                                        )
                                    }
                                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg"
                                >
                                    Accept
                                </button>

                                <button
                                    onClick={() =>
                                        updateStatus(
                                            booking._id,
                                            "completed"
                                        )
                                    }
                                    className="bg-[#8a3ffc] hover:bg-[#6d28d9] text-white px-4 py-2 rounded-lg"
                                >
                                    Complete
                                </button>

                            </div>

                        </div>

                    ))
                }

            </div>

        </div>

    );

}
