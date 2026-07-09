const mongoose = require('mongoose');

const VaultItemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Item name is required"]
    },
    username: {
        type: String,
        required: [true, "Username is required"]
    },
    password: {
        type: String,
        required: [true, "Password is required"]
    },
    website: { 
    type: String, 
    required: [true, "Website is required"]
  },
  category: { 
    type: String, 
    default: "Social" 
  },
  lastModified: { 
    type: String, 
    default: "" 
  },
  isFavorite: {
    type: Boolean,
    default: false
  }
})

module.exports = mongoose.model('VaultItem', VaultItemSchema);