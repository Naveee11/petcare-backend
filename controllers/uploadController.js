const multer = require('multer');
const s3 = require('../config/digitalOcean');
const { v4: uuidv4 } = require('uuid');

// Configure multer storage
const storage = multer.memoryStorage();

// File filter to accept only images
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, GIF, WEBP, and SVG are allowed.'), false);
  }
};

const upload = multer({ 
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

const uploadFile = upload.single('image');

const uploadToSpaces = async (req, res, next) => {
    const file = req.file;
    if (!file) {
        return next();
    }

    // Additional validation (redundant but safe)
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
    if (!allowedTypes.includes(file.mimetype)) {
        return res.status(400).json({ message: 'Invalid file type' });
    }

    const params = {
        Bucket: process.env.DO_SPACE_NAME,
        Key: `${uuidv4()}-${file.originalname}`,
        Body: file.buffer,
        ACL: 'public-read',
        ContentType: file.mimetype
    };

    try {
        const data = await s3.upload(params).promise();
        req.imageUrl = data.Location;
        next();
    } catch (err) {
        console.error('Upload error:', err);
        return res.status(500).json({ 
            message: 'Upload failed', 
            error: err.message 
        });
    }
};

module.exports = { uploadFile, uploadToSpaces };