const Ground = require('../models/Ground');

// Get all grounds
exports.getAllGrounds = async (req, res) => {
  try {
    const grounds = await Ground.find();
    res.json(grounds);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get ground by ID
exports.getGroundById = async (req, res) => {
  try {
    const ground = await Ground.findById(req.params.id);
    if (!ground) {
      return res.status(404).json({ message: 'Ground not found' });
    }
    res.json(ground);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create ground
exports.createGround = async (req, res) => {
  const ground = new Ground(req.body);
  try {
    const newGround = await ground.save();
    res.status(201).json(newGround);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update ground
exports.updateGround = async (req, res) => {
  try {
    const ground = await Ground.findById(req.params.id);
    if (!ground) {
      return res.status(404).json({ message: 'Ground not found' });
    }

    Object.assign(ground, req.body);
    const updatedGround = await ground.save();
    res.json(updatedGround);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete ground
exports.deleteGround = async (req, res) => {
  try {
    const ground = await Ground.findByIdAndDelete(req.params.id);
    if (!ground) {
      return res.status(404).json({ message: 'Ground not found' });
    }
    res.json({ message: 'Ground deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add review
exports.addReview = async (req, res) => {
  try {
    const ground = await Ground.findById(req.params.id);
    if (!ground) {
      return res.status(404).json({ message: 'Ground not found' });
    }

    const review = {
      userId: req.body.userId,
      rating: req.body.rating,
      comment: req.body.comment,
    };

    ground.reviews.push(review);
    
    // Update average rating
    const totalRating = ground.reviews.reduce((sum, r) => sum + r.rating, 0);
    ground.rating = totalRating / ground.reviews.length;

    const updatedGround = await ground.save();
    res.json(updatedGround);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
