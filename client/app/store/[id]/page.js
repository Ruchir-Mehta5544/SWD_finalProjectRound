"use client";

import { useEffect, useState } from "react";

import API from "../../../services/api";

export default function StorePage({ params }) {

    const [store, setStore] = useState(null);

    const [items, setItems] = useState([]);

    useEffect(() => {

        fetchStore();

    }, []);

    const fetchStore = async () => {

        try {

            const response = await API.get(
                `/store/${params.id}`
            );

            setStore(response.data.store);

            setItems(response.data.items);

        } catch(err) {

            console.log(err);

        }

    };

    if(!store) {

        return <h1>Loading...</h1>;

    }

    return (

        <div className="p-10">

            <h1 className="text-4xl font-bold text-orange-500">

                {store.storeName}

            </h1>

            <p className="mt-2 text-gray-600">

                {store.description}

            </p>

            <div className="grid grid-cols-3 gap-5 mt-10">

                {
                    items.map((item) => (

                        <div
                            key={item._id}
                            className="bg-white shadow-md rounded-xl p-4"
                        >

                            <img
                                src={`http://localhost:5000/uploads/${item.image}`}
                                className="h-[200px] w-full object-cover rounded-lg"
                            />

                            <h2 className="text-2xl font-bold mt-3">

                                {item.itemName}

                            </h2>

                            <p className="text-gray-500">

                                ₹{item.price}

                            </p>

                            <p className="text-sm text-gray-400 mt-2">

                                {item.description}

                            </p>

                        </div>

                    ))
                }

            </div>

        </div>

    );

}