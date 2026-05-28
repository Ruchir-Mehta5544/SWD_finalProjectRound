"use client";

import { useEffect, useState } from "react";

import API from "../../services/api";

export default function BookingsPage() {

    const [bookings, setBookings] = useState([]);

    async function fetchBookings() {

        try {

            const token = localStorage.getItem("token");

            const response = await API.get(
                "/booking/my-bookings",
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

    const cancelBooking = async (bookingId) => {

        try {

            const token = localStorage.getItem("token");

            await API.put(
                `/booking/cancel/${bookingId}`,
                {},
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

                My Bookings

            </h1>

            <div className="space-y-5">

                {
                    bookings.map((booking) => (

                        <div
                            key={booking._id}
                            className="bg-white border border-amber-100 shadow-sm rounded-lg p-5"
                        >

                            <h2 className="text-2xl font-bold">

                                {booking.store.storeName}

                            </h2>

                            <p className="mt-2">

                                Status:
                                {" "}
                                <span className="font-bold">

                                    {booking.status}

                                </span>

                            </p>

                            <p>

                                Total:
                                {" "}
                                ₹{booking.totalAmount}

                            </p>

                            <button
                                onClick={() =>
                                    cancelBooking(booking._id)
                                }
                                className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg mt-4"
                            >
                                Cancel Booking
                            </button>

                        </div>

                    ))
                }

            </div>

        </div>

    );

}
