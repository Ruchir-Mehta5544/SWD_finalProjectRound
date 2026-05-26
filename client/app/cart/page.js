"use client";

import { useEffect, useState } from "react";

import API from "../../services/api";

export default function CartPage() {

    const [cart, setCart] = useState(null);

    useEffect(() => {

        fetchCart();

    }, []);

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

        window.location.reload();

    } catch(err) {

        console.log(err);

    }

};
    const fetchCart = async () => {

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

        }

    };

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

        return <h1 className="p-10">Cart Empty</h1>;

    }

    let total = 0;

    cart.items.forEach((cartItem) => {

        total +=
            cartItem.item.price *
            cartItem.quantity;

    });

    return (

        <div className="p-10">

            <h1 className="text-4xl font-bold text-orange-500 mb-10">

                Your Cart

            </h1>

            <div className="space-y-5">

                {
                    cart.items.map((cartItem) => (

                        <div
                            key={cartItem.item._id}
                            className="bg-white shadow-md rounded-xl p-5 flex justify-between items-center"
                        >

                            <div>

                                <h2 className="text-2xl font-bold">

                                    {cartItem.item.itemName}

                                </h2>

                                <p>

                                    ₹{cartItem.item.price}

                                </p>

                                <p>

                                    Quantity:
                                    {" "}
                                    {cartItem.quantity}

                                </p>

                            </div>

                            <button
                                onClick={() =>
                                    removeItem(cartItem.item._id)
                                }
                                className="bg-red-500 text-white px-4 py-2 rounded-lg"
                            >
                                Remove
                            </button>

                        </div>

                    ))
                }

            </div>

            <h1 className="text-3xl font-bold mt-10">

                Total: ₹{total}

            </h1>

        </div>

    );

}