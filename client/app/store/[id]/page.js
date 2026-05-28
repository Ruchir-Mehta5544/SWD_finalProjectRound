"use client";

import { use, useEffect, useState } from "react";

import API from "../../../services/api";

const addToCart = async (itemId) => {

    try {

        const token = localStorage.getItem("token");

        await API.post(
            "/cart/add",
            {
                itemId,
                quantity: 1
            },
            {
                headers: {
                    authorization: token
                }
            }
        );

        alert("Item Added To Cart");

    } catch(err) {

        console.log(err);

        alert(err.response?.data?.message || "Unable to add item");

    }

};

export default function StorePage({ params }) {

    const { id } = use(params);

    const [store, setStore] = useState(null);

    const [items, setItems] = useState([]);

    async function fetchStore() {

        try {

            const response = await API.get(
                `/store/${id}`
            );

            setStore(response.data.store);

            setItems(response.data.items);

        } catch(err) {

            console.log(err);

        }

    }

    useEffect(() => {

        const timeout = setTimeout(() => {
            fetchStore();
        }, 0);

        return () => clearTimeout(timeout);

    }, [id]);

    if(!store) {

        return <h1 className="p-10 text-[#7c2d12]">Loading...</h1>;

    }

    return (

        <div className="min-h-screen bg-[#fff7ed] p-6 md:p-10">

            <h1 className="text-4xl font-bold text-[#9a3412]">

                {store.storeName}

            </h1>

            <p className="mt-2 text-[#7c2d12] max-w-3xl">

                {store.description}

            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">

                {
                    items.map((item) => (

                        <div
                            key={item._id}
                            className="bg-white border border-amber-100 shadow-sm rounded-lg p-4"
                        >

                            <img
                                src={
                                    item.image
                                        ? `http://localhost:5000/uploads/${item.image}`
                                        : "https://placehold.co/600x400/ea580c/fff7ed?text=Munchies"
                                }
                                alt={item.itemName}
                                className="h-[200px] w-full object-cover rounded-lg"
                            />

                            <h2 className="text-2xl font-bold mt-3 text-[#2f1b12]">

                                {item.itemName}

                            </h2>

                            <p className="text-[#9a3412] font-semibold">

                                Rs. {item.price}

                            </p>

                            <p className="text-sm text-[#7c2d12] mt-2">

                                {item.description}

                            </p>

                            <p className="text-sm text-[#92400e] mt-2">
                                Stock: {item.quantity}
                            </p>

                            <button
                                onClick={() => addToCart(item._id)}
                                disabled={item.quantity <= 0}
                                className="mt-4 bg-[#ea580c] hover:bg-[#c2410c] disabled:bg-stone-300 text-white px-4 py-2 rounded-lg w-full"
                            >
                                Add to Cart
                            </button>

                        </div>

                    ))
                }

            </div>

        </div>

    );

}
