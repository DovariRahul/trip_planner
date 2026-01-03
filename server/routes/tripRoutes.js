const express = require('express');
const router = express.Router();
const tripController = require('../controllers/tripController');

// Async handler wrapper to catch promise rejections
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

router.post('/trip-plan', asyncHandler(tripController.createTripPlan));
router.post('/budget-calculation', asyncHandler(tripController.calculateBudget));
router.post('/chatbot', asyncHandler(tripController.chatWithBot));
router.get('/itinerary', asyncHandler(tripController.getItinerary));

router.post('/user-profile', asyncHandler(require('../controllers/userController').loginOrUpdateUser));
router.get('/user-profile', asyncHandler(require('../controllers/userController').getUserProfile));

module.exports = router;
