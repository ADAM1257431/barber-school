const mongoose = require('mongoose');

const formationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  duration: { type: String, required: true },
  price: { type: String, required: true },
  images: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('Formation', formationSchema);
