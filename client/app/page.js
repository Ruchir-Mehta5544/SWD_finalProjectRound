"use client";

import { useEffect, useState } from "react";

import API from "../services/api";

import Navbar from "../components/Navbar";
import StoreCard from "../components/Storecard";

export default function Home() {

    const [stores, setStores] = useState([]);

    async function fetchStores() {

        try {

            const response = await API.get("/store");

            setStores(response.data);

        } catch(err) {

            console.log(err);

        }

    }

    useEffect(() => {

        const timeout = setTimeout(() => {
            fetchStores();
        }, 0);

        return () => clearTimeout(timeout);

    }, []);

    return (

        <div className="min-h-screen bg-[#fff7ed]">

            <Navbar />

            <main className="p-6 md:p-10 max-w-7xl mx-auto">

                <h1 className="text-4xl md:text-5xl font-bold text-[#9a3412]">

                    Late Night Cravings?

                </h1>

                <p className="mt-3 text-[#7c2d12] max-w-2xl">

                    Order from hostel stores across BITS Hyderabad.

                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">

                    {
                        stores.map((store) => (

                            <StoreCard
                                key={store._id}
                                store={store}
                            />

                        ))
                    }

                </div>

            </main>

        </div>

    );

}
