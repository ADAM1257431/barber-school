const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');
const auth = require('../middleware/auth');

// Public contact
router.post('/', messageController.createMessage);

// Admin management
router.get('/', auth, messageController.getAllMessages);
router.delete('/:id', auth, messageController.deleteMessage);

module.exports = router;
