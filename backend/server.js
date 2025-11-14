require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Fake Product Detection API",
    version: "1.0.0",
    endpoints: {
      auth: ["POST /api/auth/signup", "POST /api/auth/login"],
      products: ["POST /api/products/add", "GET /api/products/list", "GET /api/products/verify/:productId"]
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});