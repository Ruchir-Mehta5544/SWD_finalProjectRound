const path = require("path");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

dotenv.config({
    path: path.join(__dirname, "..", ".env")
});

const connectDB = require("../config/db");
const User = require("../models/user");
const Store = require("../models/store");
const Item = require("../models/item");
const { HOSTELS } = require("../data/hostels");

const starterItems = [
    {
        itemName: "Maggi",
        description: "Classic masala noodles for late-night cravings.",
        price: 40,
        quantity: 70,
        image: ""
    },
    {
        itemName: "Cold Coffee",
        description: "Chilled coffee for long study sessions.",
        price: 60,
        quantity: 45,
        image: ""
    },
    {
        itemName: "Chips",
        description: "Crunchy salted snack pack.",
        price: 20,
        quantity: 80,
        image: ""
    },
    {
        itemName: "Cheese Sandwich",
        description: "Grilled sandwich with cheese and veggies.",
        price: 55,
        quantity: 35,
        image: ""
    },
    {
        itemName: "Paneer Roll",
        description: "Soft roll stuffed with spiced paneer filling.",
        price: 75,
        quantity: 30,
        image: ""
    },
    {
        itemName: "Masala Fries",
        description: "Crispy fries tossed in house masala.",
        price: 65,
        quantity: 40,
        image: ""
    },
    {
        itemName: "Chocolate Brownie",
        description: "Dense chocolate brownie for dessert breaks.",
        price: 50,
        quantity: 30,
        image: ""
    },
    {
        itemName: "Lemon Iced Tea",
        description: "Refreshing iced tea with a citrus kick.",
        price: 45,
        quantity: 45,
        image: ""
    },
    {
        itemName: "Oreo Shake",
        description: "Creamy shake blended with Oreo crumbs.",
        price: 80,
        quantity: 25,
        image: ""
    },
    {
        itemName: "Veg Puff",
        description: "Flaky puff with a warm vegetable filling.",
        price: 30,
        quantity: 55,
        image: ""
    }
];

const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "");

const seed = async () => {
    await connectDB();

    const password = await bcrypt.hash("owner123", 10);
    const userPassword = await bcrypt.hash("user123", 10);
    const adminPassword = await bcrypt.hash("admin123", 10);

    await User.findOneAndUpdate(
        {
            email: "student@munchies.local"
        },
        {
            name: "Demo Student",
            email: "student@munchies.local",
            password: userPassword,
            role: "user",
            isBlocked: false
        },
        {
            upsert: true,
            returnDocument: "after",
            setDefaultsOnInsert: true
        }
    );

    await User.findOneAndUpdate(
        {
            email: "admin@munchies.local"
        },
        {
            name: "Munchies Admin",
            email: "admin@munchies.local",
            password: adminPassword,
            role: "admin",
            isBlocked: false
        },
        {
            upsert: true,
            returnDocument: "after",
            setDefaultsOnInsert: true
        }
    );

    for(const hostel of HOSTELS) {
        const slug = slugify(hostel);

        const owner = await User.findOneAndUpdate(
            {
                email: `${slug}.owner@munchies.local`
            },
            {
                name: `${hostel} Owner`,
                email: `${slug}.owner@munchies.local`,
                password,
                role: "owner"
            },
            {
                upsert: true,
                returnDocument: "after",
                setDefaultsOnInsert: true
            }
        );

        const store = await Store.findOneAndUpdate(
            {
                hostel,
                roomNumber: "000"
            },
            {
                storeName: `${hostel} Munchies`,
                hostel,
                roomNumber: "000",
                description: `Starter marketplace store for ${hostel} hostel. Room numbers are valid from 000 to 399.`,
                owner: owner._id,
                isActive: true
            },
            {
                upsert: true,
                returnDocument: "after",
                setDefaultsOnInsert: true
            }
        );

        for(const item of starterItems) {
            await Item.findOneAndUpdate(
                {
                    store: store._id,
                    itemName: item.itemName
                },
                {
                    ...item,
                    store: store._id
                },
                {
                    upsert: true,
                    returnDocument: "after",
                    setDefaultsOnInsert: true
                }
            );
        }
    }

    console.log(`Seeded ${HOSTELS.length} hostel owners and starter stores.`);
    console.log("Owner login password for seeded accounts: owner123");
    console.log("Demo user login: student@munchies.local / user123");
    console.log("Demo admin login: admin@munchies.local / admin123");

    process.exit(0);
};

seed().catch((err) => {
    console.error(err.message);
    process.exit(1);
});
