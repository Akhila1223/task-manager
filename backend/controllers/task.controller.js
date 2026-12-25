const TaskService = require("../services/task.service");

const taskService = new TaskService();

const getTasks = async (req, res) => {
  try {
    const tasks = await taskService.find();
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createTask = async (req, res) => {
  try {
    const { title, description, deadline } = req.body;

    const taskDetails = {
      title,
      description,
      deadline,
    };

    if (req.file) {
      taskDetails.linkedFile = req.file.buffer;
      taskDetails.fileName = req.file.originalname;
    }

    const task = await taskService.create(taskDetails);

    const result = task.toObject();
    delete result.linkedFile;

    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await taskService.update(id, req.body);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await taskService.delete(id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const viewFile = async (req, res) => {
  try {
    const task = await taskService.findById(req.params.id);

    if (!task || !task.linkedFile) {
      return res.status(404).json({ message: "File not found" });
    }

    res.setHeader("Content-Type", "application/pdf");
    res.send(task.linkedFile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const downloadFile = async (req, res) => {
  try {
    const task = await taskService.findById(req.params.id);

    if (!task || !task.linkedFile) {
      return res.status(404).json({ message: "File not found" });
    }

    res.attachment(task.fileName || "task.pdf");
    res.setHeader("Content-Type", "application/pdf");
    res.send(task.linkedFile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  viewFile,
  downloadFile,
};