
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/api/books", (req, res) => {
  res.json([
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      category: "Self Help",
      available: true
    }
  ]);
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
