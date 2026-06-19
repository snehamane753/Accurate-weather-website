const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Load reviews from file if exists
let reviews = [];
if (fs.existsSync("reviews.json")) {
  reviews = JSON.parse(fs.readFileSync("reviews.json", "utf-8"));
}

// Save reviews to file
function saveReviews() {
  fs.writeFileSync("reviews.json", JSON.stringify(reviews, null, 2));
}

// POST review
app.post("/api/reviews", (req, res) => {
  const { name, address, email, review } = req.body;

  if (!name || !email || !review) {
    return res.status(400).json({ message: "Please fill required fields" });
  }

  const newReview = {
    id: reviews.length + 1,
    name,
    address,
    email,
    review,
    date: new Date().toLocaleString()
  };

  reviews.push(newReview);
  saveReviews();

  res.status(201).json(newReview);
});

// GET all reviews
app.get("/api/reviews", (req, res) => {
  res.json(reviews);
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
