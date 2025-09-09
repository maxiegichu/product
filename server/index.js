const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory transaction store (use a database in production)
let transactions = [];

// Get all transactions
app.get("/transactions", (req, res) => {
  res.json(transactions);
});

// Create new transaction
app.post("/transactions", (req, res) => {
  const newTransaction = {
    id: Date.now(),
    ...req.body,
    status: "pending",
  };
  transactions.push(newTransaction);
  res.json(newTransaction);
});

// Release a transaction
app.post("/transactions/:id/release", (req, res) => {
  const transaction = transactions.find(
    (t) => t.id === Number(req.params.id)
  );
  if (transaction) {
    transaction.status = "released";
    res.json(transaction);
  } else {
    res.status(404).json({ error: "Transaction not found" });
  }
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
