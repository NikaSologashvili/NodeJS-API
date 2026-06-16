const express = require('express');
const { countOrdersByStatus, getTopSpenders } = require('../controllers/orderController');

const router = express.Router();

router.get('/count-by-status', countOrdersByStatus);
router.get('/top-spenders', getTopSpenders);

module.exports = router;
