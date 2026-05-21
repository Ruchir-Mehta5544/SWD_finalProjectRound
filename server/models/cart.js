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

            quantity: Number
        }
    ]

});

module.exports = mongoose.model("Cart", cartSchema);