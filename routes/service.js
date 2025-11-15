const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const serviceController = require('../controllers/serviceController');

router.post('/category/:categoryId/service', auth, serviceController.createService);
router.get('/category/:categoryId/services', auth, serviceController.listServices);
router.put('/category/:categoryId/service/:serviceId', auth, serviceController.updateService);
router.delete('/category/:categoryId/service/:serviceId', auth, serviceController.deleteService);

module.exports = router;
