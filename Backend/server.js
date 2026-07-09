require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const VaultItem = require("./VaultItem");

const app = express();

app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 5000;

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("🚀 Live connection established with MongoDB!"))
  .catch((err) => console.error("❌ Database link crashed:", err));

app.get("/api/items", async (req, res) => {
  try {
    const allItems = await VaultItem.find();
    res.status(200).json(allItems);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Could not read data", error: error.message });
  }
});

app.post("/api/items", async (req, res) => {
  try {
    const newRecord = new VaultItem({
      name: req.body.name,
      username: req.body.username,
      password: req.body.password,
      website: req.body.website,
      category: req.body.category,
    });
      const savedRecord = await newRecord.save();
      res.status(201).json(savedRecord);
  } catch (error) {
      res.status(400).json({message: "Data Validation failed", error: error.message})
  }
});

// ROUTE C: Update an existing item (Handles Auto-Save and Favorites)
// ':id' acts as a dynamic URL variable parameter matching our document _id
app.put('/api/items/:id', async (req, res) => {
  try {
    // Mechanism: Finds the matching item by ID, updates it with incoming req.body text, 
    // and { new: true } tells MongoDB to return the freshly updated data record.
    const updatedRecord = await VaultItem.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { returnDocument: 'after' } 
    );
    
    if (!updatedRecord) {
      return res.status(404).json({ message: "Item not found in database" });
    }
    
    res.status(200).json(updatedRecord);
  } catch (error) {
    res.status(400).json({ message: "Update failed", error: error.message });
  }
});

// ROUTE D: Delete an item permanently
app.delete('/api/items/:id', async (req, res) => {
  try {
    // Mechanism: Locates the specified ID from the URL parameter and purges it from disk storage
    const deletedRecord = await VaultItem.findByIdAndDelete(req.params.id);
    
    if (!deletedRecord) {
      return res.status(404).json({ message: "Item not found in database" });
    }
    
    res.status(200).json({ message: "Item successfully deleted from database" });
  } catch (error) {
    res.status(500).json({ message: "Deletion failed", error: error.message });
  }
});

app.listen(PORT, () => console.log(`🛰️ Backend server running smoothly on port ${PORT}`));
