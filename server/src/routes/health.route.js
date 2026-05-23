const express = require('express')
const healthController = require('../controllers/health.controller')

const healtRoute = express.Router()


healtRoute.get('/', healthController.health)


module.exports = healtRoute