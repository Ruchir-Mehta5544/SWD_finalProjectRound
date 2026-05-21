const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({

    itemName: String,

    description: String,

    price: Number,

    quantity: Number,

    image: String,

    store: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Store"
    }

});

module.exports = mongoose.model("Item", itemSchema);