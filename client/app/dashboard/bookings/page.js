"use client";

import { useEffect, useState } from "react";

import API from "../../../services/api";

export default function OwnerBookingsPage() {

    const [bookings, setBookings] = useState([]);

    useEffect(() => {

        fetchBookings();

    }, []);

    const fetchBookings = async () => {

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

    };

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

        <div className="p-10">

            <h1 className="text-4xl font-bold mb-10">

                Store Orders

            </h1>

            <div className="space-y-5">

                {
                    bookings.map((booking) => (

                        <div
                            key={booking._id}
                            className="bg-white shadow-md rounded-xl p-5"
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
                                    className="bg-green-500 text-white px-4 py-2 rounded-lg"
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
                                    className="bg-blue-500 text-white px-4 py-2 rounded-lg"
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