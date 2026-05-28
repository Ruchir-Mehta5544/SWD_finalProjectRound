const mongoose = require("mongoose");

const connectDB = async () => {

    const mongoURI = process.env.MONGO_URI && process.env.MONGO_URI.trim();

    if(!mongoURI) {
        throw new Error("MONGO_URI is missing in server/.env");
    }

    if(!/^mongodb(\+srv)?:\/\//.test(mongoURI)) {
        throw new Error(
            "Invalid MONGO_URI. It must start with mongodb:// or mongodb+srv://"
        );
    }

    try {

        await mongoose.connect(mongoURI);

        console.log("MongoDB Connected");

    } catch(err) {

        console.error("MongoDB connection failed:", err.message);

        throw err;

    }

};

module.exports = connectDB;
