import express from "express";
import upload from "../middleware/upload.js";

const router = express.Router();

router.post("/upload", upload.single("image"), (req, res) => {
  try {
    const { name, mrp, sellPrice, description } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "No image uploaded" });
    }

    if (!name || !mrp || !sellPrice) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    res.status(200).json({
      message: "Product uploaded successfully",
      product: {
        name,
        mrp,
        sellPrice,
        description,
        image: req.file.filename,
        imageUrl: `/uploads/${req.file.filename}`,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
