const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservationController');
const auth = require('../middleware/auth');

// Public booking
router.post('/', reservationController.createReservation);

// Admin management
router.get('/', auth, reservationController.getAllReservations);
router.put('/:id/status', auth, reservationController.updateReservationStatus);

module.exports = router;
