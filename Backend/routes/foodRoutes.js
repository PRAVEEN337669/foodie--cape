 const express = require("express");
const router = express.Router();
const Food = require("../models/Food");

// ✅ ADD PRODUCT
router.post("/add", async (req, res) => {
  try {
    console.log("BODY:", req.body); // debug

    const food = new Food(req.body);
    const saved = await food.save();

    res.status(201).json(saved);

  } catch (err) {
    console.error("ERROR:", err.message); // show real error
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET PRODUCTS
router.get("/", async (req, res) => {
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (err) {
    res.status(500).json({ error: err.message });
    router.post("/add", async (req, res) => {
  try {
    console.log("BODY:", req.body);  // 🔍 see incoming data

    const food = await Food.create(req.body);

    res.status(201).json(food);

  } catch (err) {
    console.error("🔥 ERROR:", err); // 👈 VERY IMPORTANT
    res.status(500).json({ error: err.message });
    router.post("/add", async (req, res) => {
  try {
    console.log("BODY:", req.body); // see incoming data

    const food = await Food.create(req.body);

    res.status(201).json(food);
  } catch (err) {
    console.error("🔥 ERROR:", err); // <-- this will show the real issue
    res.status(500).json({ error: err.message });
  }
});

  }
});

  }
});

module.exports = router;
