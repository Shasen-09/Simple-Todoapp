const express = require('express');
const { testingController } = require('../controllers/testController');

//router object
const router = express.Router()


//routes GET | POST | UPDATE | DELETE
router.get('/', testingController)
//export
module.exports = router  