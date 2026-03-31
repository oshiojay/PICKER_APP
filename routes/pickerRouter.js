const router = require('express').Router();
const { createUser, updateUser, verifyEmail, login } = require('../controller/pickerController');
const { upload } = require('../middleware/multer');

 router.post('/user', createUser);
 router.put('/update/:id', upload.single('profilePicture'), updateUser);
 router.post('/user/check', verifyEmail)
 router.post('/login', login)

 module.exports = router