const todoModel = require("../models/todoModel");

const createTodocontroller = async (req, res) => {
  try {
    const { title, description, createdBy } = req.body
    if (!title || !description) {
      return res.status(500).send({
        success: false,
        message: 'please provide title and description'
      })
    }
    const todo = new todoModel({ title, description, createdBy });
    const result = await todo.save()
    res.status(201).send({
      success: true,
      message: 'your task has been created',
      result
    })
  } catch (error) {
    console.log(error)
    res.status(500).send({
      success: false,
      message: 'error in create todo api',
      error

    })
  }
};

//GET TODO
const getTodocontroller = async (req, res) => {
  try {
    //get user ID
    const { userId } = req.params;
    if (!userId) {
      return res.status(404).send({
        success: false,
        message: "No user found"
      })
    }
    //find task
    const todo = await todoModel.find({ createdBy: userId })
    if (!todo) {
      return res.status(404).send({
        success: false,
        message: "No Todo list"
      })
    }
    res.status(200).send({
      success: true,
      message: "Your todos",
      todo

    })
  } catch (error) {
    console.log(error)
    res.status(500).send({
      success: false,
      message: 'Invalid API key',
      error
    })
  }
}


//delete api
const deleteTodocontroller = async (req, res) => {
  try {

    const { id } = req.params

    if (!id) {
      return res.status(404).send({
        success: false,
        message: 'No todo found with this ID'

      })
    }
    //find id
    const todo = await todoModel.findByIdAndDelete(id.trim());
    if (!todo) {
      return res.status(404).send({
        success: false,
        message: 'No task found'
      })
    }
    res.status(200).send({
      success: true,
      message: 'Your task has been deleted',
    })
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: 'Error in deletion',
      error
    })
  }
}
//UPDATE todo
const updateTodoController = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).send({
        success: false,
        message: 'Please provide todo id'
      })
    }
    const data = req.body
    //update
    const todo = await todoModel.findByIdAndUpdate(id, { $set: data }, { returnOriginal: false })
    res.status(200).send({
      success: true,
      message: 'Todo has been updated',
      todo
    })
  } catch (error) {
    console.log(error)
    res.status(500).send({
      success: false,
      message: 'Failed to update',
      error
    })
  }
}

module.exports = { createTodocontroller, getTodocontroller, deleteTodocontroller, updateTodoController };