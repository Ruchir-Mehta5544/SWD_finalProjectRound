"use client";

import { useEffect, useState } from "react";

import API from "../../services/api";

export default function CartPage() {

    const [cart, setCart] = useState(null);
    const [error, setError] = useState("");

    const checkout = async () => {

        try {

            const token = localStorage.getItem("token");

            await API.post(
                "/booking/checkout",
                {},
                {
                    headers: {
                        authorization: token
                    }
                }
            );

            alert("Booking Placed");

            setCart(null);

        } catch(err) {

            console.log(err);
            setError(err.response?.data?.message || "Checkout failed");

        }

    };

    async function fetchCart() {

        try {

            const token = localStorage.getItem("token");

            const response = await API.get(
                "/cart",
                {
                    headers: {
                        authorization: token
                    }
                }
            );

            setCart(response.data);

        } catch(err) {

            console.log(err);
            setCart(null);

        }

    }

    useEffect(() => {

        const timeout = setTimeout(() => {
            fetchCart();
        }, 0);

        return () => clearTimeout(timeout);

    }, []);

    const removeItem = async (itemId) => {

        try {

            const token = localStorage.getItem("token");

            await API.delete(
                `/cart/remove/${itemId}`,
                {
                    headers: {
                        authorization: token
                    }
                }
            );

            fetchCart();

        } catch(err) {

            console.log(err);

        }

    };

    if(!cart) {

        return <h1 className="p-10 min-h-screen bg-[#fff7ed] text-[#7c2d12]">Cart Empty</h1>;

    }

    let total = 0;

    cart.items.forEach((cartItem) => {

        total +=
            cartItem.item.price *
            cartItem.quantity;

    });

    return (

        <div className="min-h-screen bg-[#fff7ed] p-6 md:p-10">

            <h1 className="text-4xl font-bold text-[#9a3412] mb-10">

                Your Cart

            </h1>

            <div className="space-y-5">

                {
                    cart.items.map((cartItem) => (

                        <div
                            key={cartItem.item._id}
                            className="bg-white border border-amber-100 shadow-sm rounded-lg p-5 flex justify-between items-center"
                        >

                            <div>

                                <h2 className="text-2xl font-bold text-[#2f1b12]">

                                    {cartItem.item.itemName}

                                </h2>

                                <p className="text-[#9a3412] font-semibold">

                                    Rs. {cartItem.item.price}

                                </p>

                                <p className="text-[#7c2d12]">

                                    Quantity:
                                    {" "}
                                    {cartItem.quantity}

                                </p>

                            </div>

                            <button
                                onClick={() =>
                                    removeItem(cartItem.item._id)
                                }
                                className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg"
                            >
                                Remove
                            </button>

                        </div>

                    ))
                }

            </div>

            <h1 className="text-3xl font-bold mt-10 text-[#2f1b12]">

                Total: Rs. {total}

            </h1>

            {
                error && (
                    <p className="mt-4 text-rose-700">
                        {error}
                    </p>
                )
            }

            <button
                onClick={checkout}
                className="mt-6 bg-[#ea580c] hover:bg-[#c2410c] text-white px-6 py-3 rounded-lg"
            >
                Checkout
            </button>

        </div>

    );

}
