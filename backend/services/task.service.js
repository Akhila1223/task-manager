const Task = require("../models/task.model");

class TaskService {
  find = async () => {
    const tasks = await Task.find({});
    return tasks;
  };

  create = async (body) => {
    const task = new Task(body);
    const savedTask = await task.save();
    return savedTask;
  };

  update = async (id, body) => {
    const updatedTask = await Task.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });
    return updatedTask;
  };

  delete = async (id) => {
    const deletedTask = await Task.findByIdAndDelete(id);
    return deletedTask;
  };
  findById = async (id) => {
    const task = await Task.findById(id).select("+linkedFile");
    return task;
  };
}

module.exports = TaskService;
