const mongoose = require("mongoose");
const { HOSTELS, isValidRoomNumber } = require("../data/hostels");

const storeSchema = new mongoose.Schema({

    storeName: {
        type: String,
        required: true
    },

    hostel: {
        type: String,
        required: true,
        enum: HOSTELS
    },

    roomNumber: {
        type: String,
        required: true,
        validate: {
            validator: isValidRoomNumber,
            message: "Room number must be between 000 and 399"
        }
    },

    description: {
        type: String
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    isActive: {
        type: Boolean,
        default: true
    }

}, {
    timestamps: true
});

storeSchema.index({ hostel: 1, roomNumber: 1 }, { unique: true });

module.exports = mongoose.model("Store", storeSchema);
