const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, ".env")
});

const connectDB = require("./config/db");

const app = express();


// MIDDLEWARES

app.use(cors());

app.use(express.json());

app.use("/uploads", express.static("uploads"));


// ROUTES

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/store", require("./routes/storeRoutes"));

app.use("/api/cart", require("./routes/cartRoutes"));

app.use("/api/booking", require("./routes/bookingRoutes"));

app.use("/api/admin", require("./routes/adminRoutes"));


// TEST ROUTE

app.get("/", (req, res) => {

    res.send("Munchies API Running");

});


// SERVER START

const PORT = process.env.PORT || 5000;

const startServer = async () => {

    try {

        await connectDB();

        app.listen(PORT, () => {

            console.log(`Server running on ${PORT}`);

        });

    } catch(err) {

        console.error(err.message);

        process.exit(1);

    }

};

startServer();
