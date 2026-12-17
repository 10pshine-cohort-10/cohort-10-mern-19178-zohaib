const express = require('express');
const auth = require('../middleware/auth');
const noteController = require('../controllers/noteController');

const router = express.Router();

router.use(auth);

router.get('/', noteController.getAll);
router.get('/:id', noteController.getOne);
router.post('/', noteController.create);
router.put('/:id', noteController.update);
router.delete('/:id', noteController.remove);

module.exports = router;