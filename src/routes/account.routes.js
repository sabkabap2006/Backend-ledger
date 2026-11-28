const express = require("express");
const { authMiddleware } = require("../middleware/auth.middleware");
const accountController = require("../controllers/account.controller");
const router = express.Router();

/**
 * -POST /api/accounts
 * -Create a new account
 * -Protected route
 */
router.post("/", authMiddleware, accountController.createAccountController);
/**
 * -Get All user accounts 
 */
router.get("/", authMiddleware, accountController.getAllUserAccountsController);
module.exports = router;
