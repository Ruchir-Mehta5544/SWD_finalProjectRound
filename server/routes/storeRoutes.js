const express = require("express");
const multer = require("multer");

const Store = require("../models/store");
const Item = require("../models/item");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const {
    HOSTELS,
    isValidHostel,
    isValidRoomNumber,
    normalizeRoomNumber
} = require("../data/hostels");

const router = express.Router();


// MULTER STORAGE

const storage = multer.diskStorage({

    destination: function(req, file, cb) {

        const fs = require("fs");

        if(!fs.existsSync("uploads")) {
            fs.mkdirSync("uploads");
        }

        cb(null, "uploads/");

    },

    filename: function(req, file, cb) {

        cb(null, Date.now() + "-" + file.originalname);

    }

});

const upload = multer({ storage });


// HOSTEL OPTIONS

router.get("/hostels", (req, res) => {

    res.json({
        hostels: HOSTELS,
        roomNumberRange: {
            min: "000",
            max: "399"
        }
    });

});


// CREATE STORE

router.post(
    "/create",
    authMiddleware,
    roleMiddleware("owner", "admin"),
    async (req, res) => {

        try {

            const {
                storeName,
                hostel,
                roomNumber,
                description
            } = req.body;

            const normalizedRoomNumber = normalizeRoomNumber(roomNumber);

            if(!isValidHostel(hostel)) {
                return res.status(400).json({
                    message: "Invalid hostel"
                });
            }

            if(!isValidRoomNumber(normalizedRoomNumber)) {
                return res.status(400).json({
                    message: "Room number must be between 000 and 399"
                });
            }

            const existingStore = await Store.findOne({
                hostel,
                roomNumber: normalizedRoomNumber
            });

            if(existingStore) {
                return res.status(400).json({
                    message: "A store already exists for this hostel and room"
                });
            }

            const store = new Store({
                storeName,
                hostel,
                roomNumber: normalizedRoomNumber,
                description,
                owner: req.user.id
            });

            await store.save();

            res.json(store);

        } catch(err) {

            res.status(500).json(err);

        }

    }
);


// GET ALL STORES

router.get("/", async (req, res) => {

    try {

        const stores = await Store.find({
            isActive: true
        }).populate("owner", "name email");

        res.json(stores);

    } catch(err) {

        res.status(500).json(err);

    }

});


// GET SINGLE STORE

router.get("/:id", async (req, res) => {

    try {

        const store = await Store.findById(req.params.id);

        if(!store || !store.isActive) {
            return res.status(404).json({
                message: "Store not found"
            });
        }

        const items = await Item.find({
            store: req.params.id,
            quantity: {
                $gt: 0
            }
        });

        res.json({
            store,
            items
        });

    } catch(err) {

        res.status(500).json(err);

    }

});


// IMAGE UPLOAD

router.post(
    "/upload",
    authMiddleware,
    roleMiddleware("owner", "admin"),
    upload.single("image"),
    (req, res) => {

        if(!req.file) {
            return res.status(400).json({
                message: "Image is required"
            });
        }

        res.json({
            image: req.file.filename
        });

    }
);


// CREATE ITEM

router.post(
    "/item/create",
    authMiddleware,
    roleMiddleware("owner", "admin"),
    async (req, res) => {

        try {

            const {
                itemName,
                description,
                price,
                quantity,
                image,
                store
            } = req.body;

            const storeDoc = await Store.findById(store);

            if(!storeDoc) {
                return res.status(404).json({
                    message: "Store not found"
                });
            }

            if(
                req.user.role !== "admin" &&
                storeDoc.owner.toString() !== req.user.id
            ) {
                return res.status(403).json({
                    message: "You can only add items to your own store"
                });
            }

            const item = new Item({
                itemName,
                description,
                price: Number(price),
                quantity: Number(quantity),
                image,
                store
            });

            await item.save();

            res.json(item);

        } catch(err) {

            res.status(500).json(err);

        }

    }
);


// DELETE ITEM

router.delete(
    "/item/:id",
    authMiddleware,
    roleMiddleware("owner", "admin"),
    async (req, res) => {

        try {

            const item = await Item.findById(req.params.id);

            if(!item) {
                return res.status(404).json({
                    message: "Item not found"
                });
            }

            const store = await Store.findById(item.store);

            if(
                req.user.role !== "admin" &&
                (!store || store.owner.toString() !== req.user.id)
            ) {
                return res.status(403).json({
                    message: "You can only delete items from your own store"
                });
            }

            await Item.findByIdAndDelete(req.params.id);

            res.json({
                message: "Item deleted"
            });

        } catch(err) {

            res.status(500).json(err);

        }

    }
);

module.exports = router;
