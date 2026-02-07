const express = require('express');
const router = express.Router();

const checkAge = require('../middleware/checkAge');
const registerController = require('../controllers/registerController');

router.get('/', checkAge, registerController);  

module.exports = router;
