const Formation = require('../models/Formation');

exports.getAllFormations = async (req, res) => {
  try {
    const formations = await Formation.find().sort({ createdAt: -1 });
    res.json(formations);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getFormationById = async (req, res) => {
  try {
    const formation = await Formation.findById(req.params.id);
    if (!formation) return res.status(404).json({ message: 'Formation not found' });
    res.json(formation);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createFormation = async (req, res) => {
  try {
    const { title, description, duration, price } = req.body;
    const images = req.files ? req.files.map(f => `/uploads/${f.filename}`) : [];

    if (images.length < 2 || images.length > 6) {
      return res.status(400).json({ message: 'Please upload between 2 and 6 images.' });
    }

    const newFormation = new Formation({ title, description, duration, price, images });
    const savedFormation = await newFormation.save();
    res.status(201).json(savedFormation);
  } catch (err) {
    res.status(400).json({ message: 'Invalid data' });
  }
};

exports.updateFormation = async (req, res) => {
  try {
    const { title, description, duration, price } = req.body;
    const updateData = { title, description, duration, price };

    if (req.files && req.files.length > 0) {
      const images = req.files.map(f => `/uploads/${f.filename}`);
      if (images.length < 2 || images.length > 6) {
        return res.status(400).json({ message: 'Please upload between 2 and 6 images.' });
      }
      updateData.images = images;
    }

    const updatedFormation = await Formation.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updatedFormation) return res.status(404).json({ message: 'Formation not found' });
    res.json(updatedFormation);
  } catch (err) {
    res.status(400).json({ message: 'Invalid data' });
  }
};

exports.deleteFormation = async (req, res) => {
  try {
    const deletedFormation = await Formation.findByIdAndDelete(req.params.id);
    if (!deletedFormation) return res.status(404).json({ message: 'Formation not found' });
    res.json({ message: 'Formation deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
