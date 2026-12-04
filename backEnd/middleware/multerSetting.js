const multer = require('multer');
const path = require('path');

// Formats d'images autorisés
const MIME_TYPES = {
    'image/jpg': 'jpg',
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp'
};

// On définit une adresse absolue et non relative du dossier de stockage image
const imageDirectory = path.resolve(__dirname, '..', 'images');

// Configuration du stockage
const storage = multer.diskStorage({

    // Dossier de destination
    destination: (req, file, callback) => {
        callback(null, imageDirectory); // Dossier de stockage 
    },

    // Génération d'un nom de fichier unique avec un timestamp
    filename: (req, file, callback) => {
      const name = file.originalname.split(' ').join('_').split('.')[0];
      const extension = MIME_TYPES[file.mimetype];
      const timestamp = Math.floor(Date.now() / 1000);
      const finalName = `${name}_${timestamp}.${extension}`;
      callback(null, finalName);
    }
});

// Filtrage des fichiers
const fileFilter = (req, file, callback) => {

    if (MIME_TYPES[file.mimetype]) {
        callback(null, true);
    } else {
        const error = new Error(
            'Seuls les formats JPG, JPEG, PNG et WEBP sont autorisés.'
        );

        error.status = 415;
        callback(error);
    }
};

// Configuration de Multer
const upload = multer({

    storage: storage,

    fileFilter: fileFilter,

    // Limitation des images téléchargées
    limits: {
        fileSize: 1 * 1024 * 1024, // 1 Mo maximum
    }

}).single('image');

module.exports = {upload};


