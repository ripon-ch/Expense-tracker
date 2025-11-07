const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");
const protect = require("../middleware/authMiddleware");

// 🧾 Add a new expense
router.post("/", protect, async (req, res) => {
    try {
        const { title, amount, category, date } = req.body;
        if (!title || !amount || !category) {
            return res.status(400).json({ message: "All field are required" });
            const expense = await Expense.create({
                user: req.user._id,
                title,
                amount,
                category,
                date: date || date.now()
            });
            res.status(201).json({
                success: true,
                message: "Expense added successfully",
                expense
            });
        }
    } catch (error) {
        console.error("Error adding expense:", error);
        res.status(500).json({ message: "Server error" });
    }
});

// 📋 Get all expenses for the logged-in user
router.get("/", protect, async (req, res) => {
    try {
        const expense = await expense
            .find({
                user: req.user._id
            })
            .sort({ date: -1 });
    res.status(200).json({ success: true, count: expenses.length, expenses });
  } catch (error) {
    console.error("Error fetching expenses:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;