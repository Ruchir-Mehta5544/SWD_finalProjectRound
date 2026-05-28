const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({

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

            quantity: {
                type: Number,
                default: 1
            }
        }

    ]

}, {
    timestamps: true
});

cartSchema.index({ user: 1, store: 1 }, { unique: true });

module.exports = mongoose.model("Cart", cartSchema);
