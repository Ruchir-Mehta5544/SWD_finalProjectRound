"use client";

import { useEffect, useState } from "react";

import API from "../../services/api";

export default function Dashboard() {

    const [hostels, setHostels] = useState([]);
    const [stores, setStores] = useState([]);
    const [storeForm, setStoreForm] = useState({
        storeName: "",
        hostel: "",
        roomNumber: "000",
        description: ""
    });
    const [itemForm, setItemForm] = useState({
        store: "",
        itemName: "",
        description: "",
        price: "",
        quantity: "",
        imageFile: null
    });
    const [message, setMessage] = useState("");

    useEffect(() => {
        fetchHostels();
        fetchStores();
    }, []);

    const authHeaders = () => ({
        authorization: localStorage.getItem("token")
    });

    async function fetchHostels() {
        const response = await API.get("/store/hostels");
        setHostels(response.data.hostels);
    }

    async function fetchStores() {
        const response = await API.get("/store");
        setStores(response.data);
    }

    const handleStoreChange = (e) => {
        setStoreForm({
            ...storeForm,
            [e.target.name]: e.target.value
        });
    };

    const handleItemChange = (e) => {
        setItemForm({
            ...itemForm,
            [e.target.name]: e.target.value
        });
    };

    const createStore = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            await API.post(
                "/store/create",
                storeForm,
                {
                    headers: authHeaders()
                }
            );

            setMessage("Store created");
            setStoreForm({
                storeName: "",
                hostel: "",
                roomNumber: "000",
                description: ""
            });
            fetchStores();
        } catch(err) {
            setMessage(err.response?.data?.message || "Store creation failed");
        }
    };

    const createItem = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            let image = "";

            if(itemForm.imageFile) {
                const imageData = new FormData();
                imageData.append("image", itemForm.imageFile);

                const uploadResponse = await API.post(
                    "/store/upload",
                    imageData,
                    {
                        headers: {
                            ...authHeaders()
                        }
                    }
                );

                image = uploadResponse.data.image;
            }

            await API.post(
                "/store/item/create",
                {
                    store: itemForm.store,
                    itemName: itemForm.itemName,
                    description: itemForm.description,
                    price: itemForm.price,
                    quantity: itemForm.quantity,
                    image
                },
                {
                    headers: authHeaders()
                }
            );

            setMessage("Item created");
            setItemForm({
                store: "",
                itemName: "",
                description: "",
                price: "",
                quantity: "",
                imageFile: null
            });
        } catch(err) {
            setMessage(err.response?.data?.message || "Item creation failed");
        }
    };

    return (
        <div className="p-6 md:p-10 bg-[#fff7ed] min-h-screen">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-bold text-[#9a3412]">
                    Owner Dashboard
                </h1>

                <p className="mt-2 text-[#7c2d12]">
                    Create hostel stores and manage inventory. Valid room numbers run from 000 to 399.
                </p>

                {
                    message && (
                        <p className="mt-6 bg-white border border-amber-200 text-[#7c2d12] p-3 rounded-lg">
                            {message}
                        </p>
                    )
                }

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                    <form onSubmit={createStore} className="bg-white border border-amber-100 p-6 rounded-lg shadow-sm">
                        <h2 className="text-2xl font-bold mb-5">
                            Create Store
                        </h2>

                        <input
                            name="storeName"
                            value={storeForm.storeName}
                            onChange={handleStoreChange}
                            placeholder="Store name"
                            className="border p-3 w-full mb-4 rounded-lg"
                            required
                        />

                        <select
                            name="hostel"
                            value={storeForm.hostel}
                            onChange={handleStoreChange}
                            className="border p-3 w-full mb-4 rounded-lg"
                            required
                        >
                            <option value="">Select hostel</option>
                            {
                                hostels.map((hostel) => (
                                    <option key={hostel} value={hostel}>
                                        {hostel}
                                    </option>
                                ))
                            }
                        </select>

                        <input
                            name="roomNumber"
                            value={storeForm.roomNumber}
                            onChange={handleStoreChange}
                            placeholder="Room number, e.g. 127"
                            minLength="3"
                            maxLength="3"
                            pattern="[0-3][0-9][0-9]"
                            className="border p-3 w-full mb-4 rounded-lg"
                            required
                        />

                        <textarea
                            name="description"
                            value={storeForm.description}
                            onChange={handleStoreChange}
                            placeholder="Description"
                            className="border p-3 w-full mb-4 rounded-lg"
                        />

                        <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg">
                            Save Store
                        </button>
                    </form>

                    <form onSubmit={createItem} className="bg-white border border-amber-100 p-6 rounded-lg shadow-sm">
                        <h2 className="text-2xl font-bold mb-5">
                            Add Inventory Item
                        </h2>

                        <select
                            name="store"
                            value={itemForm.store}
                            onChange={handleItemChange}
                            className="border p-3 w-full mb-4 rounded-lg"
                            required
                        >
                            <option value="">Select store</option>
                            {
                                stores.map((store) => (
                                    <option key={store._id} value={store._id}>
                                        {store.storeName} - {store.hostel} {store.roomNumber}
                                    </option>
                                ))
                            }
                        </select>

                        <input
                            name="itemName"
                            value={itemForm.itemName}
                            onChange={handleItemChange}
                            placeholder="Item name"
                            className="border p-3 w-full mb-4 rounded-lg"
                            required
                        />

                        <textarea
                            name="description"
                            value={itemForm.description}
                            onChange={handleItemChange}
                            placeholder="Description"
                            className="border p-3 w-full mb-4 rounded-lg"
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <input
                                name="price"
                                value={itemForm.price}
                                onChange={handleItemChange}
                                placeholder="Price"
                                type="number"
                                min="1"
                                className="border p-3 w-full mb-4 rounded-lg"
                                required
                            />

                            <input
                                name="quantity"
                                value={itemForm.quantity}
                                onChange={handleItemChange}
                                placeholder="Quantity"
                                type="number"
                                min="0"
                                className="border p-3 w-full mb-4 rounded-lg"
                                required
                            />
                        </div>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                                setItemForm({
                                    ...itemForm,
                                    imageFile: e.target.files[0]
                                })
                            }
                            className="border p-3 w-full mb-4 rounded-lg"
                        />

                        <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg">
                            Save Item
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );

}
