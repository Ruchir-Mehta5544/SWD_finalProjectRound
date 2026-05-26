"use client";

import { useEffect, useState } from "react";

import API from "../../services/api";

export default function BookingsPage() {

    const [bookings, setBookings] = useState([]);

    useEffect(() => {

        fetchBookings();

    }, []);

    const fetchBookings = async () => {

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

    };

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

        <div className="p-10">

            <h1 className="text-4xl font-bold text-orange-500 mb-10">

                My Bookings

            </h1>

            <div className="space-y-5">

                {
                    bookings.map((booking) => (

                        <div
                            key={booking._id}
                            className="bg-white shadow-md rounded-xl p-5"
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
                                className="bg-red-500 text-white px-4 py-2 rounded-lg mt-4"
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