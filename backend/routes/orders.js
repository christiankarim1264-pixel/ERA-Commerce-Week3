const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authenticateToken');
const {
createOrder, getAll0rders, getMyOrders, getOrderById,
getAllOrders
} = require('../controllers/orderController');

router.post('/', authenticateToken, createOrder);
router.get('/', authenticateToken, getAllOrders);
router.get('/my', authenticateToken, getMyOrders);
router.get('/:id', authenticateToken, getOrderById);

module.exports = router;