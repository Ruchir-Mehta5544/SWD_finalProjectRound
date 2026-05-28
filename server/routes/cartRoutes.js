const express = require("express");

const Cart = require("../models/cart");
const Item = require("../models/item");
const User = require("../models/user");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// GET USER CART

router.get("/", authMiddleware, async (req, res) => {

    try {

        const cart = await Cart.findOne({
            user: req.user.id
        })
            .populate("store")
            .populate("items.item");

        if(!cart || cart.items.length === 0) {
            return res.status(404).json({
                message: "Cart empty"
            });
        }

        res.json(cart);

    } catch(err) {

        res.status(500).json(err);

    }

});


// ADD ITEM TO CART

router.post("/add", authMiddleware, async (req, res) => {

    try {

        const {
            itemId,
            quantity
        } = req.body;

        const item = await Item.findById(itemId);

        if(!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        const user = await User.findById(req.user.id);

        if(user && user.isBlocked) {
            return res.status(403).json({
                message: "Your account is blocked from placing orders"
            });
        }

        if(
            user &&
            user.blockedStores.some((storeId) =>
                storeId.toString() === item.store.toString()
            )
        ) {
            return res.status(403).json({
                message: "You are blocked from this store"
            });
        }

        if(item.quantity < (Number(quantity) || 1)) {
            return res.status(400).json({
                message: "Not enough stock available"
            });
        }

        let cart = await Cart.findOne({
            user: req.user.id,
            store: item.store
        });

        if(!cart) {

            cart = new Cart({
                user: req.user.id,
                store: item.store,
                items: []
            });

        }

        const cartItem = cart.items.find((currentItem) =>
            currentItem.item.toString() === itemId
        );

        const requestedQuantity = Number(quantity) || 1;

        if(cartItem) {
            if(item.quantity < cartItem.quantity + requestedQuantity) {
                return res.status(400).json({
                    message: "Not enough stock available"
                });
            }

            cartItem.quantity += requestedQuantity;
        } else {
            cart.items.push({
                item: itemId,
                quantity: requestedQuantity
            });
        }

        await cart.save();

        const updatedCart = await Cart.findById(cart._id)
            .populate("store")
            .populate("items.item");

        res.json(updatedCart);

    } catch(err) {

        res.status(500).json(err);

    }

});


// REMOVE ITEM FROM CART

router.delete("/remove/:itemId", authMiddleware, async (req, res) => {

    try {

        const cart = await Cart.findOne({
            user: req.user.id
        });

        if(!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        cart.items = cart.items.filter((cartItem) =>
            cartItem.item.toString() !== req.params.itemId
        );

        if(cart.items.length === 0) {
            await Cart.findByIdAndDelete(cart._id);

            return res.json({
                message: "Item removed and cart cleared"
            });
        }

        await cart.save();

        res.json({
            message: "Item removed"
        });

    } catch(err) {

        res.status(500).json(err);

    }

});

module.exports = router;
