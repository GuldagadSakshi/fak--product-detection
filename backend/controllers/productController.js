const db = require("../config/db");
const { addProductToBlockchain, verifyProductOnBlockchain } = require("../blockchain/web3");
const crypto = require("crypto");

const addProduct = async (req, res) => {
  try {
    const { name, company, batchNumber, manufactureDate, expiryDate } = req.body;
    if (!name || !company) return res.status(400).json({ error: "All fields required" });
    const productId = "PROD-" + Date.now() + "-" + crypto.randomBytes(4).toString("hex").toUpperCase();
    const barcode = crypto.createHash("sha256").update(productId).digest("hex").substring(0, 16).toUpperCase();
    let blockchainHash = "";
    const blockchainResult = await addProductToBlockchain(productId, name, company, batchNumber, manufactureDate);
    if (blockchainResult.success) blockchainHash = blockchainResult.transactionHash;
    const [result] = await db.query(
      "INSERT INTO products (product_id, name, company, batch_number, manufacture_date, expiry_date, barcode, blockchain_hash, manufacturer_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [productId, name, company, batchNumber, manufactureDate, expiryDate, barcode, blockchainHash, req.user.id]
    );
    const newProductId = result.insertId;
    const [productRows] = await db.query("SELECT id, product_id, name, company, barcode FROM products WHERE id = ?", [newProductId]);
    const product = productRows[0];
    if (!product) return res.status(500).json({ error: "Failed to add product" });
    res.status(201).json({ message: "Product added", product: { id: product.id, productId: product.product_id, name, company, barcode }, blockchainStatus: "success" });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

const verifyProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const [products] = await db.query(
      "SELECT p.id, p.product_id, p.name, p.company, u.name as manufacturer_name, p.blockchain_hash FROM products p JOIN users u ON p.manufacturer_id = u.id WHERE p.product_id = ? LIMIT 1",
      [productId]
    );
    const product = products[0];
    if (!product) return res.json({ authentic: false, message: "Product not found" });
    res.json({ authentic: true, message: "Verified", product: { productId: product.product_id, name: product.name, company: product.company, manufacturer: product.manufacturer_name || "Unknown" }, blockchainVerified: !!product.blockchain_hash });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

const verifyByBarcode = async (req, res) => {
  try {
    const { barcode } = req.params;
    const [products] = await db.query(
      "SELECT p.id, p.product_id, p.name, p.company FROM products p WHERE p.barcode = ? LIMIT 1",
      [barcode]
    );
    const product = products[0];
    if (!product) return res.json({ authentic: false, message: "Not found" });
    res.json({ authentic: true, message: "Verified", product: { productId: product.product_id, name: product.name, company: product.company } });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

const getProducts = async (req, res) => {
  try {
    const [products] = await db.query("SELECT * FROM products WHERE manufacturer_id = ?", [req.user.id]);
    res.json({ products: products || [] });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = { addProduct, verifyProduct, verifyByBarcode, getProducts };
