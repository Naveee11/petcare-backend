const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { createPet, getMyPets, getAllPets, updatePet, deletePet, getAPets } = require('../controllers/petController');
const { uploadFile, uploadToSpaces } = require('../controllers/uploadController');

// Modified create pet route to handle image upload
router.post('/', auth, uploadFile, uploadToSpaces, createPet);
router.put('/:id', auth, uploadFile, uploadToSpaces, updatePet); 
router.delete('/:id', auth, deletePet); 

router.get('/me', auth, getMyPets);
router.get('/all', getAllPets);
router.get('/:id', getAPets);

module.exports = router;