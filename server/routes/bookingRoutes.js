const express = require("express");

const Booking = require("../models/booking");
const Cart = require("../models/cart");
const Item = require("../models/item");
const Store = require("../models/store");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// CHECKOUT CART INTO BOOKING

router.post("/checkout", authMiddleware, async (req, res) => {

    try {

        const cart = await Cart.findOne({
            user: req.user.id
        }).populate("items.item");

        if(!cart || cart.items.length === 0) {
            return res.status(400).json({
                message: "Cart empty"
            });
        }

        let totalAmount = 0;

        for(const cartItem of cart.items) {
            if(!cartItem.item || cartItem.item.quantity < cartItem.quantity) {
                return res.status(400).json({
                    message: "One or more items do not have enough stock"
                });
            }

            totalAmount += cartItem.item.price * cartItem.quantity;
        }

        const booking = new Booking({
            user: req.user.id,
            store: cart.store,
            items: cart.items.map((cartItem) => ({
                item: cartItem.item._id,
                quantity: cartItem.quantity
            })),
            totalAmount
        });

        await booking.save();

        for(const cartItem of cart.items) {
            await Item.findByIdAndUpdate(cartItem.item._id, {
                $inc: {
                    quantity: -cartItem.quantity
                }
            });
        }

        await Cart.findByIdAndDelete(cart._id);

        res.json(booking);

    } catch(err) {

        res.status(500).json(err);

    }

});


// GET LOGGED-IN USER BOOKINGS

router.get("/my-bookings", authMiddleware, async (req, res) => {

    try {

        const bookings = await Booking.find({
            user: req.user.id
        })
            .populate("store")
            .populate("items.item")
            .sort({ createdAt: -1 });

        res.json(bookings);

    } catch(err) {

        res.status(500).json(err);

    }

});


// GET BOOKINGS FOR STORES OWNED BY LOGGED-IN USER

router.get("/owner-bookings", authMiddleware, async (req, res) => {

    try {

        const stores = await Store.find({
            owner: req.user.id
        }).select("_id");

        const bookings = await Booking.find({
            store: {
                $in: stores.map((store) => store._id)
            }
        })
            .populate("user", "name email")
            .populate("store")
            .populate("items.item")
            .sort({ createdAt: -1 });

        res.json(bookings);

    } catch(err) {

        res.status(500).json(err);

    }

});


// CANCEL USER BOOKING

router.put("/cancel/:id", authMiddleware, async (req, res) => {

    try {

        const booking = await Booking.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if(!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        if(booking.status === "completed") {
            return res.status(400).json({
                message: "Completed booking cannot be cancelled"
            });
        }

        booking.status = "cancelled";

        await booking.save();

        res.json(booking);

    } catch(err) {

        res.status(500).json(err);

    }

});


// UPDATE BOOKING STATUS BY STORE OWNER

router.put("/status/:id", authMiddleware, async (req, res) => {

    try {

        const {
            status
        } = req.body;

        const allowedStatuses = [
            "pending",
            "accepted",
            "completed",
            "cancelled"
        ];

        if(!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        const booking = await Booking.findById(req.params.id);

        if(!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        const store = await Store.findOne({
            _id: booking.store,
            owner: req.user.id
        });

        if(!store) {
            return res.status(403).json({
                message: "Not allowed to update this booking"
            });
        }

        booking.status = status;

        await booking.save();

        res.json(booking);

    } catch(err) {

        res.status(500).json(err);

    }

});

module.exports = router;
