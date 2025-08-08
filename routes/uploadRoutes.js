const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { uploadFile, uploadToSpaces } = require('../controllers/uploadController');

router.post('/', auth, uploadFile, uploadToSpaces);

module.exports = router;
