"use client";

import { useEffect, useState } from "react";

import API from "../services/api";

// import Navbar from "../components/Navbar";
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

            

            <main className="p-6 md:p-10 max-w-7xl mx-auto">

    <div className="bg-gradient-to-r from-orange-100 to-orange-50 rounded-3xl p-8 md:p-12 shadow-md mb-10">

        <h1 className="text-5xl md:text-6xl font-extrabold text-[#A63D14]">

            Late Night Cravings?

        </h1>

        <p className="mt-4 text-lg text-[#7c2d12] max-w-2xl">

            Order snacks, drinks and essentials from hostel stores across BITS Hyderabad.

        </p>


    </div>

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
