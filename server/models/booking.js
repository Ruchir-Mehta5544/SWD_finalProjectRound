const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    store: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Store"
    },

    items: Array,

    totalAmount: Number,

    status: {
        type: String,
        enum: [
            "pending",
            "accepted",
            "completed",
            "cancelled"
        ],
        default: "pending"
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Booking", bookingSchema);