const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    name: String,

    email: {
        type: String,
        unique: true
    },

    password: String,

    role: {
        type: String,
        enum: ["user", "owner", "admin"],
        default: "user"
    },

    warnings: {
        type: Number,
        default: 0
    },

    isBlocked: {
        type: Boolean,
        default: false
    },

    blockedStores: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Store"
    }]

});

module.exports = mongoose.model("User", userSchema);