const express = require('express');
const router = express.Router();
const { createEmployees, getEmployees } = require('../controllers/employeeController');

router.post('/', createEmployees);
router.get('/', getEmployees);

module.exports = router;
