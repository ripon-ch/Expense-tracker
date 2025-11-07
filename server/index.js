// server/index.js
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db"); // 👈 Correct path
const cors = require("cors");

dotenv.config();
connectDB(); // 👈 Call the function

const app = express();

app.use(cors());
app.use(express.json());
const expenseRoutes = require("./routes/expenseRoutes");
app.use("/api/expenses", expenseRoutes);

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);
app.get("/", (req, res) => {
  res.send("Expense Tracker API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
