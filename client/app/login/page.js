"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import API from "../../services/api";

export default function LoginPage() {

    const router = useRouter();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();
        setError("");

        try {

            const response = await API.post(
                "/auth/login",
                {
                    email: formData.email.trim(),
                    password: formData.password
                }
            );

            console.log(response.data);

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            alert("Login Successful");
            router.push("/");

        } catch(err) {

            console.log(err);

            setError(err.response?.data?.message || "Login failed");

        }

    };

    return (

        <div className="flex justify-center items-center min-h-screen bg-[#fff7ed] p-6">

            <div className="bg-white border border-amber-100 shadow-lg p-8 rounded-lg w-full max-w-[400px]">

                <h1 className="text-3xl font-bold mb-5 text-[#9a3412] text-center">

                    Login

                </h1>

                <form onSubmit={handleSubmit}>

                    {
                        error && (
                            <p className="bg-rose-50 text-rose-700 p-3 rounded-lg mb-4">
                                {error}
                            </p>
                        )
                    }

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="border border-amber-200 p-3 w-full mb-4 rounded-lg outline-none"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="border border-amber-200 p-3 w-full mb-4 rounded-lg outline-none"
                    />

                    <button
                        type="submit"
                        className="bg-[#ea580c] hover:bg-[#c2410c] text-white w-full p-3 rounded-lg"
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>

    );

}
