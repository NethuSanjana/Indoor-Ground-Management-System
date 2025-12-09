const express = require('express');
const router = express.Router();
const groundController = require('../controllers/groundController');

router.get('/', groundController.getAllGrounds);
router.get('/:id', groundController.getGroundById);
router.post('/', groundController.createGround);
router.put('/:id', groundController.updateGround);
router.delete('/:id', groundController.deleteGround);
router.post('/:id/reviews', groundController.addReview);

module.exports = router;
