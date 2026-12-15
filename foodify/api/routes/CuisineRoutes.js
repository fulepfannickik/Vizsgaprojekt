const express = require("express");

const router = express.Router();

const { isUserLoggedIn, isUserAdmin } = require("../middlewares/authHandler");

// Publikus végpontok:
// router.get("/", getCuisines);
// router.get("/:Id", getCuisine);

// Nem publikus végpontok (később védeni kell):
// router.post("/", /* [ isUserLoggedIn, isUserAdmin, ], */ createCuisine);
// router.patch("/:Id", /* [ isUserLoggedIn, isUserAdmin, ], */ updateCuisine);
// router.delete("/:Id", /* [ isUserLoggedIn, isUserAdmin, ], */ deleteCuisine);

module.exports = router;