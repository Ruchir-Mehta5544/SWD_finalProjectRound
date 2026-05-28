const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({

    itemName: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    price: {
        type: Number,
        required: true
    },

    quantity: {
        type: Number,
        required: true
    },

    image: {
        type: String
    },

    store: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Store"
    }

});

module.exports = mongoose.model("Item", itemSchema);