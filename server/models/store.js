const mongoose = require("mongoose");

const storeSchema = new mongoose.Schema({

    storeName: String,

    hostel: String,

    roomNumber: String,

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

});

module.exports = mongoose.model("Store", storeSchema);