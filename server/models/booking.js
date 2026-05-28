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

    items: [

        {
            item: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Item"
            },

            quantity: Number
        }

    ],

    totalAmount: {
        type: Number
    },

    status: {
        type: String,

        enum: [
            "pending",
            "accepted",
            "completed",
            "cancelled",
            "cancellation_requested",
            "cancellation_rejected"
        ],

        default: "pending"
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Booking", bookingSchema);
