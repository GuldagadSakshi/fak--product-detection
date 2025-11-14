const express = require("express");
const { addProduct, verifyProduct, verifyByBarcode, getProducts } = require("../controllers/productController");
const { authenticateToken, requireRole } = require("../middleware/auth");
const router = express.Router();

router.post("/add", authenticateToken, requireRole("manufacturer"), addProduct);
router.get("/list", authenticateToken, requireRole("manufacturer"), getProducts);
router.get("/verify/:productId", verifyProduct);
router.get("/verify-barcode/:barcode", verifyByBarcode);

module.exports = router;
