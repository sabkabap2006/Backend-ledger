const accountModel = require("../models/account.model")

async function createAccountController(req, res) {
    try {
        const user = req.user
        const existingAccount = await accountModel.findOne({ user: user._id })
        if (existingAccount) {
            return res.status(400).json({ message: "Account already exists" })
        }

        const account = await accountModel.create({
            user: user._id,
            ...req.body
        })

        return res.status(201).json({
            message: "Account created successfully",
            account
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || "Internal server error"
        })
    }
}
async function getAllUserAccountsController(req, res) {
    try {
        const user = req.user
        const accounts = await accountModel.find({ user: user._id })
        return res.status(200).json({
            message: "Accounts fetched successfully",
            accounts
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || "Internal server error"
        })
    }
}

module.exports = {
    createAccountController,
    getAllUserAccountsController
}
