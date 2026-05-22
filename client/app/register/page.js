"use client";

import { useState } from "react";

export default function RegisterPage() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

       import API from "../../services/api";

    };

    return (

        <div className="flex justify-center items-center min-h-screen bg-orange-50">

            <div className="bg-white shadow-lg rounded-2xl p-8 w-[400px]">

                <h1 className="text-3xl font-bold text-orange-500 mb-6 text-center">

                    Create Account

                </h1>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="border w-full p-3 rounded-lg mb-4 outline-none"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="border w-full p-3 rounded-lg mb-4 outline-none"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="border w-full p-3 rounded-lg mb-5 outline-none"
                    />

                    <button
                        type="submit"
                        className="bg-orange-500 hover:bg-orange-600 text-white w-full p-3 rounded-lg font-semibold"
                    >
                        Register
                    </button>

                </form>

            </div>

        </div>

    );

}