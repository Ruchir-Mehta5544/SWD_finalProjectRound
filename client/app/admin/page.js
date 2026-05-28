"use client";

import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar";
import API from "../../services/api";

export default function AdminPage() {

    const [users, setUsers] = useState([]);
    const [stores, setStores] = useState([]);
    const [selectedStore, setSelectedStore] = useState("");
    const [message, setMessage] = useState("");

    const authHeaders = () => ({
        authorization: localStorage.getItem("token")
    });

    async function fetchAdminData() {
        try {
            const [usersResponse, storesResponse] = await Promise.all([
                API.get("/admin/users", {
                    headers: authHeaders()
                }),
                API.get("/admin/stores", {
                    headers: authHeaders()
                })
            ]);

            setUsers(usersResponse.data);
            setStores(storesResponse.data);

            if(!selectedStore && storesResponse.data.length > 0) {
                setSelectedStore(storesResponse.data[0]._id);
            }
        } catch(err) {
            setMessage(err.response?.data?.message || "Admin access failed");
        }
    }

    useEffect(() => {
        const timeout = setTimeout(() => {
            fetchAdminData();
        }, 0);

        return () => clearTimeout(timeout);
    }, []);

    const updateRole = async (userId, role) => {
        setMessage("");

        try {
            await API.put(
                `/admin/users/${userId}/role`,
                {
                    role
                },
                {
                    headers: authHeaders()
                }
            );

            setMessage("Role updated");
            fetchAdminData();
        } catch(err) {
            setMessage(err.response?.data?.message || "Role update failed");
        }
    };

    const toggleGlobalBlock = async (user) => {
        setMessage("");

        try {
            await API.put(
                `/admin/users/${user._id}/block`,
                {
                    isBlocked: !user.isBlocked
                },
                {
                    headers: authHeaders()
                }
            );

            setMessage(user.isBlocked ? "User unblocked" : "User blocked");
            fetchAdminData();
        } catch(err) {
            setMessage(err.response?.data?.message || "Block update failed");
        }
    };

    const toggleStoreBlock = async (user) => {
        setMessage("");

        if(!selectedStore) {
            setMessage("Select a store first");
            return;
        }

        const isBlockedForStore = user.blockedStores?.some((storeId) =>
            storeId === selectedStore || storeId?._id === selectedStore
        );

        try {
            await API.put(
                `/admin/users/${user._id}/store-block/${selectedStore}`,
                {
                    isBlocked: !isBlockedForStore
                },
                {
                    headers: authHeaders()
                }
            );

            setMessage(isBlockedForStore ? "Store block removed" : "Store block added");
            fetchAdminData();
        } catch(err) {
            setMessage(err.response?.data?.message || "Store block update failed");
        }
    };

    return (
        <div className="min-h-screen bg-[#fff7ed]">
            <Navbar />

            <main className="p-6 md:p-10 max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold text-[#9a3412]">
                    Admin Dashboard
                </h1>

                <p className="mt-2 text-[#7c2d12]">
                    Manage user roles, global blocks, and store-specific blocks.
                </p>

                {
                    message && (
                        <p className="mt-6 bg-white border border-amber-200 text-[#7c2d12] p-3 rounded-lg">
                            {message}
                        </p>
                    )
                }

                <div className="mt-8 bg-white border border-amber-100 rounded-lg p-5 shadow-sm">
                    <label className="block font-semibold text-[#2f1b12] mb-2">
                        Store for store-specific blocking
                    </label>

                    <select
                        value={selectedStore}
                        onChange={(e) => setSelectedStore(e.target.value)}
                        className="border border-amber-200 p-3 rounded-lg w-full md:w-[420px]"
                    >
                        {
                            stores.map((store) => (
                                <option key={store._id} value={store._id}>
                                    {store.storeName} - {store.hostel} {store.roomNumber}
                                </option>
                            ))
                        }
                    </select>
                </div>

                <div className="grid grid-cols-1 gap-4 mt-6">
                    {
                        users.map((user) => {
                            const isBlockedForStore = user.blockedStores?.some((storeId) =>
                                storeId === selectedStore || storeId?._id === selectedStore
                            );

                            return (
                                <div
                                    key={user._id}
                                    className="bg-white border border-amber-100 rounded-lg p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                                >
                                    <div>
                                        <h2 className="text-xl font-bold text-[#2f1b12]">
                                            {user.name || "Unnamed User"}
                                        </h2>

                                        <p className="text-[#7c2d12]">
                                            {user.email}
                                        </p>

                                        <p className="text-sm text-[#92400e]">
                                            Role: {user.role} | Warnings: {user.warnings || 0} | Global block: {user.isBlocked ? "Yes" : "No"}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-3">
                                        <select
                                            value={user.role}
                                            onChange={(e) => updateRole(user._id, e.target.value)}
                                            className="border border-amber-200 p-2 rounded-lg"
                                        >
                                            <option value="user">User</option>
                                            <option value="owner">Owner</option>
                                            <option value="admin">Admin</option>
                                        </select>

                                        <button
                                            onClick={() => toggleGlobalBlock(user)}
                                            className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg"
                                        >
                                            {user.isBlocked ? "Unblock Globally" : "Block Globally"}
                                        </button>

                                        <button
                                            onClick={() => toggleStoreBlock(user)}
                                            className="bg-[#8a3ffc] hover:bg-[#6d28d9] text-white px-4 py-2 rounded-lg"
                                        >
                                            {isBlockedForStore ? "Unblock Store" : "Block Store"}
                                        </button>
                                    </div>
                                </div>
                            );
                        })
                    }
                </div>
            </main>
        </div>
    );

}
