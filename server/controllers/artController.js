const Art = require("../models/Art");

// ADMIN: upload art
exports.createArt = async (req, res) => {
  try {
    const { title, imageUrl, price } = req.body;

    if (!title || !imageUrl || !price) {
      return res.status(400).json({ message: "All fields required" });
    }

    const art = await Art.create({
      title,
      imageUrl,
      price,
    });

    res.status(201).json(art);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUBLIC: get all available arts
exports.getAllArts = async (req, res) => {
  try {
    const arts = await Art.find({ isSold: false }).sort({ createdAt: -1 });
    res.json(arts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
