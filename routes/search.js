const express = require("express");
const SearchUsersController = require("../src/controllers/search/searchUserController");
const router = express.Router();
const authMiddleware = require("../src/middleware/authMiddleware");

router.get("/search-users", authMiddleware,SearchUsersController.searchUsersByPhone);

module.exports = router;
