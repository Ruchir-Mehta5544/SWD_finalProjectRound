const express = require("express");

const User = require("../models/user");
const Store = require("../models/store");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.use(authMiddleware);
router.use(roleMiddleware("admin"));


// LIST USERS

router.get("/users", async (req, res) => {

    try {

        const users = await User.find().select("-password");

        res.json(users);

    } catch(err) {

        res.status(500).json(err);

    }

});


// BLOCK OR UNBLOCK USER GLOBALLY

router.put("/users/:id/block", async (req, res) => {

    try {

        const user = await User.findByIdAndUpdate(
            req.params.id,
            {
                isBlocked: Boolean(req.body.isBlocked)
            },
            {
                new: true
            }
        ).select("-password");

        if(!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(user);

    } catch(err) {

        res.status(500).json(err);

    }

});


// BLOCK OR UNBLOCK USER FOR A SPECIFIC STORE

router.put("/users/:id/store-block/:storeId", async (req, res) => {

    try {

        const store = await Store.findById(req.params.storeId);

        if(!store) {
            return res.status(404).json({
                message: "Store not found"
            });
        }

        const update = req.body.isBlocked
            ? {
                $addToSet: {
                    blockedStores: store._id
                }
            }
            : {
                $pull: {
                    blockedStores: store._id
                }
            };

        const user = await User.findByIdAndUpdate(
            req.params.id,
            update,
            {
                new: true
            }
        ).select("-password");

        if(!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(user);

    } catch(err) {

        res.status(500).json(err);

    }

});

module.exports = router;
