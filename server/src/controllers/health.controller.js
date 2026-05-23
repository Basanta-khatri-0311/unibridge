const healtService = require('../services/health.service')

exports.health = async (req, res, next) => {
    try {
        const { port } = req.body
        const result = await healtService.healthService({ port })
        res.status(201).json({ success: true, port: port })
    } catch (error) {
        console.log(error)
    }
}