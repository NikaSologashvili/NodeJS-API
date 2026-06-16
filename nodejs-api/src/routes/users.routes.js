const express = require('express');
const { getActiveUsers } = require('../controllers/userController');

const router = express.Router();

router.get('/active', getActiveUsers);

module.exports = router;
