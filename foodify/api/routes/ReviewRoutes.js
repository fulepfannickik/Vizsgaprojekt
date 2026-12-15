const express = require("express");

const router = express.Router();

const { isUserLoggedIn, isUserAdmin } = require("../middlewares/authHandler");

// Publikus végpontok:
// router.get("/", getReviews);
// router.get("/:Id", getReview);

// Nem publikus végpontok (később védeni kell):
// router.post("/", /* [ isUserLoggedIn, ], */ createReview);
// router.patch("/:Id", /* [ isUserLoggedIn, ], */ updateReview);
// router.delete("/:Id", /* [ isUserLoggedIn, isUserAdmin, ], */ deleteReview);

module.exports = router;