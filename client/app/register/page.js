"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import API from "../../services/api";


export default function RegisterPage() {

    const router = useRouter();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();
        setMessage("");

        try {

            const response = await API.post(
                "/auth/register",
                formData
            );

            console.log(response.data);
            setMessage("Registered successfully. You can log in now.");
            router.push("/login");

        } catch(err) {

            console.log(err);
            setMessage(err.response?.data?.message || "Registration failed");

        }

    };

    return (

        <div className="flex justify-center items-center min-h-screen bg-[#fff7ed] p-6">

            <div className="bg-white border border-amber-100 shadow-lg rounded-lg p-8 w-full max-w-[400px]">

                <h1 className="text-3xl font-bold text-[#9a3412] mb-6 text-center">

                    Create Account

                </h1>

                <form onSubmit={handleSubmit}>

                    {
                        message && (
                            <p className="bg-amber-50 text-[#7c2d12] p-3 rounded-lg mb-4">
                                {message}
                            </p>
                        )
                    }

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="border border-amber-200 w-full p-3 rounded-lg mb-4 outline-none"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="border border-amber-200 w-full p-3 rounded-lg mb-4 outline-none"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="border border-amber-200 w-full p-3 rounded-lg mb-5 outline-none"
                    />

                    <button
                        type="submit"
                        className="bg-[#ea580c] hover:bg-[#c2410c] text-white w-full p-3 rounded-lg font-semibold"
                    >
                        Register
                    </button>

                </form>

            </div>

        </div>

    );

}
