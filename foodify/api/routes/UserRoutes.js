const express = require("express");

const router = express.Router();

// Ha már megvan a UserController, vedd ki a kommentet:
// const { getUser, getUsers, createUser, updateUser, deleteUser } = require("../controllers/UserController");

// const { isUserLoggedIn, isUserAdmin } = require("../middlewares/authHandler");

// Publikus / regisztrációs végpont:
// router.post("/", createUser);

// Nem publikus végpontok (később védve lesznek):
// router.get("/", /* [ isUserLoggedIn, isUserAdmin, ], */ getUsers);
// router.get("/:Id", /* [ isUserLoggedIn, isUserAdmin, ], */ getUser);
// router.patch("/:Id", /* [ isUserLoggedIn, isUserAdmin, ], */ updateUser);
// router.delete("/:Id", /* [ isUserLoggedIn, isUserAdmin, ], */ deleteUser);

module.exports = router;