const express = require('express');
const router = express.Router();
const formationController = require('../controllers/formationController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', formationController.getAllFormations);
router.get('/:id', formationController.getFormationById);

// Admin routes (with multi-file upload)
router.post('/', auth, upload.array('images', 6), formationController.createFormation);
router.put('/:id', auth, upload.array('images', 6), formationController.updateFormation);
router.delete('/:id', auth, formationController.deleteFormation);

module.exports = router;
