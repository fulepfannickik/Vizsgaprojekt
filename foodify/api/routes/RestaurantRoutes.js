const express = require("express");

const router = express.Router();

const { getRestaurants, createRestaurant, updateRestaurant, deleteRestaurant } = require("../controllers/RestaurantController");

const { isUserLoggedIn, isUserAdmin } = require("../middlewares/authHandler");

router.get("/", getRestaurants);
// router.get("/:Id", getRestaurant);

// Nem publikus végpontok (később védve lesznek):
// router.post("/", /* [ isUserLoggedIn, isUserAdmin, ], */ createRestaurant);
// router.patch("/:Id", /* [ isUserLoggedIn, isUserAdmin, ], */ updateRestaurant);
// router.delete("/:Id", /* [ isUserLoggedIn, isUserAdmin, ], */ deleteRestaurant);

module.exports = router;