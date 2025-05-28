const express = require('express');
const { createTodocontroller, deleteTodocontroller, getTodocontroller, updateTodoController } = require('../controllers/todoController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router()

//create todo
router.post('/create', authMiddleware, createTodocontroller);

//GET TODO
router.post('/getAll/:userId', authMiddleware
  , getTodocontroller);
//DELETE TODO
router.post('/delete/:id', authMiddleware, deleteTodocontroller);

//UPDATE TODO
router.patch('/update/:id', authMiddleware, updateTodoController);


module.exports = router;