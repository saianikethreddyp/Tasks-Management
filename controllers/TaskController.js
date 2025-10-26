const Task = require("../models/Task");



const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ msg: "Enter the title and description" });
    }

    const newTask = await Task.create({
      title,
      description,
      user: req.user.id
    });

    return res.status(201).json(newTask);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Server error", error });
  }
};


const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
    return res.status(200).json(tasks);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Server error", error });
  }
};

const deleteTask = async (req, res) => {
    console.log("server hitted delete")
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });

    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    return res.status(200).json({ msg: "Task deleted successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Server error", error });
  }
};

module.exports = { createTask, getTasks,deleteTask };
